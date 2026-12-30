import { defineConfig, devices } from '@playwright/test';
import { apiURL, baseURL } from './test-data/urls';

const CI = !!process.env.CI;

// BROWSER=firefox npm test
const deviceNames: Record<string, string> = {
  chromium: 'Desktop Chrome',
  firefox: 'Desktop Firefox',
  webkit: 'Desktop Safari',
};
const deviceName = deviceNames[process.env.BROWSER || 'chromium'];

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: CI,
  retries: CI ? 2 : 0,
  workers: CI ? 1 : undefined,
  reporter: CI ? [['github'], ['list'], ['blob']] : [['list'], ['html']],
  use: {
    ...devices[deviceName],
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/, use: { baseURL: apiURL } },
    { name: 'pages', testDir: 'tests/pages' },
    { name: 'ui', testDir: 'tests/ui', dependencies: ['setup'] },
    { name: 'api', testDir: 'tests/api', use: { baseURL: apiURL } },
  ],
});
