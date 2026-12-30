import { test, expect } from '../../fixtures/test';

test.describe('Shop', () => {
  // A real network: sometimes fast, sometimes slow
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/products', async (route) => {
      await new Promise((done) => setTimeout(done, Math.random() * 500));
      await route.continue();
    });
  });

  test('the shop shows all products', async ({ shopPage }) => {
    await shopPage.open();

    await expect(shopPage.addToCartButtons).toHaveCount(40);
  });
});
