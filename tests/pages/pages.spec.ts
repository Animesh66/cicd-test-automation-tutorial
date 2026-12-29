import { test, expect } from '../../fixtures/test';
import { newCustomer } from '../../test-data/customer';

// These tests need only the web page of the shop: no API and no database

test('the login page shows the form', async ({ loginPage }) => {
  await loginPage.open();

  await expect(loginPage.email).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.signInButton).toBeEnabled();
});

test('a new visitor has an empty cart', async ({ page }) => {
  await page.goto('/cart');

  await expect(page.getByRole('heading', { name: 'Your basket is empty' })).toBeVisible();
});

test('the menu opens the shop', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('banner').getByRole('link', { name: 'Shop' }).click();

  await expect(page).toHaveURL('/shop');
});

test('different passwords are refused', async ({ page, registerPage }) => {
  await registerPage.open();
  await registerPage.register(newCustomer(), 'Different@123');

  await expect(page.getByText('Passwords do not match')).toBeVisible();
});

test('every visitor sees a title in the tab', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/\w+/);
});
