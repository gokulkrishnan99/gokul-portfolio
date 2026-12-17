import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const PREVIEW_PORT = Number(process.env.PLAYWRIGHT_PORT || 4173);
const BASE_URL = process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${PREVIEW_PORT}`;
const SYSTEM_CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USE_SYSTEM_CHROME = !process.env.CI && existsSync(SYSTEM_CHROME);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: [['list']],
  use: {
    baseURL: BASE_URL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(USE_SYSTEM_CHROME ? { channel: 'chrome' } : {}),
      },
    },
  ],
  ...(process.env.PLAYWRIGHT_EXTERNAL_SERVER
    ? {}
    : {
        webServer: {
          command: `node scripts/preview-server.mjs --port ${PREVIEW_PORT}`,
          url: BASE_URL,
          reuseExistingServer: !process.env.CI,
          timeout: 30000,
        },
      }),
});
