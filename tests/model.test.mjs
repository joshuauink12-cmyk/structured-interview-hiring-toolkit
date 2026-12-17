import test from "node:test";
import assert from "node:assert/strict";
import { bank, competencies, types } from "../src/bank.ts";
import {
  criterion,
  initial,
  scale,
  csv,
  search,
  documentFor,
} from "../src/model.ts";
test("original prompts cover all combinations", () => {
  for (const key of ["text", "id"])
    assert.equal(new Set(bank.map((q) => q[key])).size, 104);
  for (const skill of competencies) {
    assert.equal(search("", skill, "").length, 13);
    for (const t of types) assert.ok(search("", skill, t).length >= 4);
    assert.equal(scale(criterion(skill).behavior).length, 5);
  }
});
test("filters compose and ignore case", () => {
  assert.equal(
    search(" RECRUITER ", "Communication", "Role-specific").length,
    1,
  );
  assert.equal(search(" RECRUITER ", "Communication", "Behavioral").length, 0);
});
test("CSV preserves punctuation and mitigates formula prefixes", () => {
  assert.equal(csv([['a,"b"', "one\ntwo"]]), '"a,""b""","one\ntwo"');
  for (const x of ["=1", "+1", "-1", " @aa", "\t=9", "＝3"])
    assert.equal(csv([[x]])[1], "'");
});
test("guide excludes assessment data and honors order", () => {
  const p = {
    ...initial(),
    questions: [bank[3], bank[0]],
    candidate: "PRIVATE",
    criteria: [{ ...criterion("Teamwork"), notes: "PRIVATE" }],
  };
  for (const f of ["text", "csv"]) {
    const v = documentFor(p, false)[f];
    assert.ok(!v.includes("PRIVATE"));
    assert.ok(v.indexOf(bank[3].text) < v.indexOf(bank[0].text));
    assert.match(documentFor(p, true)[f], /Unrated/);
  }
});
