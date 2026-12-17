import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 1,
  use: {
    actionTimeout: 7000,
    baseURL: process.env.LIVE_URL || "http://localhost:4187/",
    launchOptions: {
      executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
    },
    viewport: { width: 1360, height: 940 },
  },
  webServer: process.env.LIVE_URL
    ? undefined
    : {
        command: "npm run preview -- --port 4187 --strictPort",
        url: "http://localhost:4187/",
        reuseExistingServer: true,
      },
});
