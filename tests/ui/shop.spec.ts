import { test, expect } from '../../fixtures/test';

test.describe('Shop', () => {
  // A real network: sometimes fast, sometimes slow
  test.beforeEach(async ({ page }) => {
    await page.route('**/api/products', async (route) => {
      await new Promise((done) => setTimeout(done, Math.random() * 500));
      await route.continue();
    });
  });

  test('the shop shows all products', { tag: '@quarantine' }, async ({ page, shopPage }) => {
    await shopPage.open();
    await page.waitForTimeout(300);

    expect(await shopPage.addToCartButtons.count()).toBe(40);
  });
});
