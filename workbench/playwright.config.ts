import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  // Serial execution keeps screenshot timing deterministic on this machine.
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 60_000,
  use: {
    // Optional local Chrome fallback matching the headless shell raster path.
    ...(process.env.MF_CHROME === "1"
      ? { channel: "chrome", launchOptions: { args: ["--disable-gpu"] } }
      : {}),
    baseURL: "http://127.0.0.1:4173",
    caret: "hide",
    screenshot: "off",
    trace: "retain-on-failure",
  },
  expect: {
    toHaveScreenshot: {
      maxDiffPixels: 32,
      threshold: 0.06,
      animations: "disabled",
      caret: "hide",
    },
  },
  webServer: {
    command: "http-server storybook-static -a 127.0.0.1 -p 4173 --silent",
    url: "http://127.0.0.1:4173/iframe.html",
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
