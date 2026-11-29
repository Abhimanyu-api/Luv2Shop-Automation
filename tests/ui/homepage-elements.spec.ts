import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Homepage UI Validation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('TC_001 - Verify Luv2Shop logo is visible', async ({ page }) => {
    await expect(page.locator('img[alt="luv2shop"]')).toBeVisible();
  });

  test('TC_002 - Verify all product categories are displayed', async ({ page }) => {
    const categories = ['Books', 'Coffee Mugs', 'Mouse Pads', 'Luggage Tags'];

    for (const category of categories) {
      await expect(page.getByRole('link', { name: category })).toBeVisible();
    }
  });

  test('TC_003 - Verify search input and button are visible', async ({ page }) => {
    await expect(page.getByPlaceholder('Search for products ...')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
  });

  test('TC_004 - Verify Login button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('TC_005 - Verify product cards are displayed', async ({ page }) => {
    await expect(page.locator('.product-box')).toHaveCount(5);
  });

});
