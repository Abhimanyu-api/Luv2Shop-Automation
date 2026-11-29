
import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Product Validation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('TC_006 - Verify product names are displayed correctly', async ({ page }) => {

    const expectedProducts = [
      'Crash Course in Python',
      'Become a Guru in JavaScript',
      'Exploring Vue.js',
      'Advanced Techniques in Big Data',
      'Crash Course in Big Data'
    ];

    const productNames = page.locator('.product-box h2');

    await expect(productNames).toHaveCount(5);

    for (let i = 0; i < expectedProducts.length; i++) {
      await expect(productNames.nth(i)).toHaveText(expectedProducts[i]);
    }
  });

  test('TC_007 - Verify product prices are displayed correctly', async ({ page }) => {

    const expectedPrices = [
      '$14.99',
      '$20.99',
      '$14.99',
      '$13.99',
      '$18.99'
    ];

    const productPrices = page.locator('.product-box .price');

    await expect(productPrices).toHaveCount(5);

    for (let i = 0; i < expectedPrices.length; i++) {
      await expect(productPrices.nth(i)).toContainText(expectedPrices[i]);
    }
  });

});
