import { test as setup, expect } from '@playwright/test';
import { testUser } from '../../test-data/test-user';

setup('create the test user', async ({ request }) => {
  const response = await request.post('auth/register', { data: { name: 'Test User', ...testUser } });

  // 201: the user is new. 400: the user is still there from the last run
  expect([201, 400]).toContain(response.status());
});
