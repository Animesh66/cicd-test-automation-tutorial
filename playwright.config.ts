import { defineConfig, devices } from '@playwright/test';
import { apiURL, baseURL } from './test-data/urls';

const CI = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: CI,
  workers: CI ? 1 : undefined,
  reporter: CI ? [['github'], ['list'], ['html', { open: 'never' }]] : [['list'], ['html']],
  use: {
    ...devices['Desktop Chrome'],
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
