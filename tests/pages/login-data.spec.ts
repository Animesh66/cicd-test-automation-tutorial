import { test, expect } from '../../fixtures/test';
import { testUser } from '../../test-data/test-user';

test('the login form sends the email and the password', async ({ page, loginPage }) => {
  // A fake answer, because this test runs without the API
  await page.route('**/api/auth/login', (route) =>
    route.fulfill({ status: 400, json: { message: 'Invalid credentials' } }),
  );
  const request = page.waitForRequest('**/api/auth/login');

  await loginPage.open();
  await loginPage.login(testUser.email, testUser.password);

  const data = (await request).postDataJSON();
  expect(data.email).toBe(testUser.email);
  expect(data.password === testUser.password, 'the password is correct').toBe(true);
  await expect(page.getByText('Invalid credentials')).toBeVisible();
});
