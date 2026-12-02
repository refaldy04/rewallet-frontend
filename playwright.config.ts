import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 120000,
  expect: { timeout: 15000 },
  use: {
    baseURL: "http://localhost:3100",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel: "chrome" },
    },
    {
      name: "mobile",
      use: {
        ...devices["iPhone 13"],
        defaultBrowserType: "chromium",
        channel: "chrome",
      },
    },
  ],
  webServer: [
    {
      command: "node --import tsx tests/fixtures/topup-backend.ts",
      url: "http://127.0.0.1:3201/health",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run dev -- --port 3100",
      url: "http://localhost:3100",
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
      env: {
        SESSION_SECRET: "rewallet-e2e-only-secret-at-least-32-characters",
        DEMO_ENABLED: "true",
        BACKEND_URL: "http://127.0.0.1:3201",
      },
    },
  ],
});
