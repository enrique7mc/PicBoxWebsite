import { defineConfig, devices } from '@playwright/test';

// BASE_URL points at a deployed site. Without it, the tests build and serve the site locally.
const baseURL = process.env.BASE_URL;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: baseURL ?? 'http://localhost:4173' },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'webkit', use: devices['iPhone 15'] },
  ],
  webServer: baseURL
    ? undefined
    : { command: 'npm run build && npm run preview', url: 'http://localhost:4173' },
});
