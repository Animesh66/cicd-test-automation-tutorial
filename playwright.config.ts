import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list'], ['html']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://localhost:5173',
    headless: false,
  },
  projects: [
    { name: 'pages', testDir: 'tests/pages' },
    { name: 'ui', testDir: 'tests/ui' },
    { name: 'api', testDir: 'tests/api', use: { baseURL: 'http://localhost:3000/api/' } },
  ],
});
