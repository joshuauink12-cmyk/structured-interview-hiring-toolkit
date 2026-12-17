import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFile } from "node:fs/promises";
test.beforeEach(async ({ page }) => {
  await page.goto("./");
  await page.locator("article").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
});
test("search, filters and keyboard", async ({ page: p }) => {
  await p.keyboard.press("Tab");
  await expect(p.getByText("Skip to content")).toBeFocused();
  await p.locator("aside").getByText("Leadership").click();
  await expect(p.getByText("13 questions")).toBeVisible();
  await p.getByLabel("Question type").selectOption("Behavioral");
  await expect(p.locator(".question")).toHaveCount(5);
  await p.getByLabel("Search questions").fill("no match 123");
  await expect(p.getByText(/No matches/)).toBeVisible();
  await p.getByText("Clear filters").click();
  await p.getByText("Show more questions").click();
  await expect(p.locator(".question")).toHaveCount(20);
});
test("structured workflow", async ({ page: p, context }) => {
  const button = (name: string) =>
    p.getByRole("button", { name, exact: true }).first();
  const click = (s: string) => button(s).click();
  const shot = async (name: string) => {
    if (process.env.SHOTS) {
      await p.evaluate(() => {
        (document.activeElement as HTMLElement)?.blur();
        window.scrollTo(0, 0);
      });
      await p.screenshot({
        path: "screenshots/" + name + ".png",
        fullPage: name !== "bank",
      });
    }
  };
  await shot("bank");
  await click("Add");
  await click("Open builder");
  await p.getByLabel("Job title").fill("Customer Support Lead");
  await p.getByLabel("Department").fill("Customer Experience");
  await p.getByLabel("Seniority").fill("Team lead");
  await p
    .getByLabel("Custom question")
    .fill("How would you communicate a service interruption?");
  await click("Add question");
  await p.getByRole("button", { name: "Up", exact: true }).last().click();
  await expect(p.locator("textarea").first()).toHaveValue(
    /service interruption/,
  );
  await p
    .locator("textarea")
    .first()
    .fill("Describe how you explained a service delay.");
  await shot("builder");
  await click("Generate guide");
  await expect(p.locator("dialog pre")).toContainText("service delay");
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await click("Copy");
  expect(await p.evaluate(() => navigator.clipboard.readText())).toContain(
    "service delay",
  );
  for (const ext of ["CSV", "TXT"]) {
    const [d] = await Promise.all([p.waitForEvent("download"), click(ext)]);
    expect(await readFile(await d.path(), "utf8")).toContain("service delay");
  }
  await p.pdf({ path: test.info().outputPath("guide.pdf") });
  await p.keyboard.press("Escape");
  await click("Remove");
  await expect(p.getByText("Questions (1)")).toBeVisible();
  await click("Scorecard");
  await p.getByLabel("Candidate ID").fill("EXAMPLE-07");
  await p.getByLabel("Interviewer", { exact: true }).fill("TA");
  await p.getByRole("radio").nth(3).check();
  await p
    .getByLabel("Supporting evidence")
    .fill("Checked understanding by asking the client to recap next steps.");
  await p.getByLabel("Interviewer notes").fill("Follow up on the handover.");
  await shot("scorecard");
  await click("Preview scorecard");
  await expect(p.locator("dialog pre")).toContainText("Rating: 4");
  await expect(p.locator("dialog pre")).toContainText("Follow up");
  await p.pdf({ path: test.info().outputPath("score.pdf") });
  await click("Close preview");
  p.on("dialog", (d) => d.accept());
  await click("Clear scorecard");
  await expect(p.getByRole("radio", { checked: true })).toHaveCount(0);
  await p.getByLabel("Required competency").fill("Scheduling");
  await click("Add criterion");
  await p.getByLabel("Expected behavior").last().fill("confirm time zones");
  await click("Remove Scheduling");
  await click("Reset");
  await click("Open builder");
  await expect(p.getByText("Questions (0)")).toBeVisible();
});
test("accessibility and responsive layout", async ({ page: p }) => {
  await p.locator(".question button").first().click();
  for (const width of [1360, 320]) {
    await p.setViewportSize({ width, height: 900 });
    for (let i = 0; i < 5; i++) {
      await p.locator("nav button").nth(i).click();
      expect(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "width " + width + " page " + i,
      ).toBe(true);
      const { violations } = await new AxeBuilder({ page: p })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      expect
        .soft(
          violations.map((v) => [
            v.id,
            v.nodes[0].target,
            v.nodes[0].failureSummary,
          ]),
        )
        .toEqual([]);
    }
  }
});
test("untrusted input is text and ephemeral", async ({ page: p }) => {
  await p.getByText("Open builder").click();
  await p.getByLabel("Custom question").fill("<img src=x onerror=alert(1)>");
  await p.getByText("Add question", { exact: true }).click();
  await p.getByText("Generate guide").click();
  await expect(p.locator("dialog img")).toHaveCount(0);
  await p.reload();
  await p.getByText("Open builder").click();
  await expect(p.getByText("Questions (0)")).toBeVisible();
  expect(
    await p.evaluate(() => localStorage.length + sessionStorage.length),
  ).toBe(0);
});
test("custom rubric, score exports and data separation on mobile", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 375, height: 812 });
  const click = (name: string) =>
    p.getByRole("button", { name, exact: true }).click();
  await click("Open builder");
  const add = async (name: string) => {
    await p.getByLabel("Required competency").fill(name);
    await click("Add criterion");
  };
  await add("communication");
  await expect(p.getByLabel("Expected behavior")).toHaveValue(/clarify/);
  await add("Quality control");
  await p
    .getByLabel("Expected behavior")
    .last()
    .fill("compare records to original invoices");
  await p
    .getByRole("combobox", { name: "Competency", exact: true })
    .selectOption("Quality control");
  await p
    .getByLabel("Custom question")
    .fill("How would you reconcile an invoice?");
  await click("Add question");
  await click("Scorecard");
  await p.getByRole("radio").last().check();
  await p.getByLabel("Supporting evidence").last().fill("=PRIVATE_TEST()");
  await click("Preview scorecard");
  const preview = p.locator("dialog pre");
  await expect(preview).toContainText("Rating: Unrated");
  await expect(preview).toContainText("Rating: 5");
  expect(
    (
      await new AxeBuilder({ page: p })
        .include("dialog")
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze()
    ).violations.map((v) => v.id),
  ).toEqual([]);
  for (const format of ["CSV", "TXT"]) {
    const [d] = await Promise.all([p.waitForEvent("download"), click(format)]);
    const content = await readFile(await d.path(), "utf8");
    expect(content).toContain(
      format === "CSV" ? "'=PRIVATE_TEST()" : "=PRIVATE_TEST()",
    );
  }
  await click("Close preview");
  await p.locator("nav button").nth(1).click();
  await click("Generate guide");
  await expect(preview).not.toContainText("PRIVATE_TEST");
  await expect(preview).toContainText("reconcile an invoice");
});
