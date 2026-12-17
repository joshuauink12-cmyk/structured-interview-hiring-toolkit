import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 1,
  use: {
    actionTimeout: 7000,
    baseURL: process.env.LIVE_URL || "http://localhost:4187/",
    launchOptions: {
      proxy:
        process.env.LIVE_URL && process.env.HTTPS_PROXY
          ? { server: process.env.HTTPS_PROXY }
          : undefined,
      executablePath:
        process.env.CHROMIUM ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    },
    viewport: { width: 1360, height: 940 },
  },
  webServer: process.env.LIVE_URL
    ? undefined
    : {
        command: "npm run preview -- --port 4187 --strictPort --bypass-lock",
        url: "http://localhost:4187/",
        reuseExistingServer: true,
      },
});
