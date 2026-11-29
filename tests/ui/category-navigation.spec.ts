
import { test, expect } from '@playwright/test';

const categories = [
  { name: 'Books', url: '/category/1' },
  { name: 'Coffee Mugs', url: '/category/2' },
  { name: 'Mouse Pads', url: '/category/3' },
  { name: 'Luggage Tags', url: '/category/4' }
];

test.describe('Luv2Shop Category Navigation and Product Validation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  for (const category of categories) {

    test(`Verify ${category.name} category and products`, async ({ page }) => {

      // Step 1: Navigate to category
      await page.getByRole('link', {
        name: category.name,
        exact: true
      }).click();

      // Step 2: Verify category URL
      await expect(page).toHaveURL(
        new RegExp(`${category.url}$`)
      );

      // Step 3: Identify all product cards
      const productCards = page.locator('.product-box');

      // Step 4: Verify at least one product is displayed
      await expect(productCards.first()).toBeVisible();

      const productCount = await productCards.count();

      expect(productCount).toBeGreaterThan(0);

      // Step 5: Dynamically validate every displayed product
      for (let i = 0; i < productCount; i++) {

        const product = productCards.nth(i);

        const productName = product.locator('h2');
        const productPrice = product.locator('.price');
        const productImage = product.locator('img');

        // Product name should not be empty
        await expect(productName).toHaveText(/\S+/);

        // Product price should have valid currency format
        await expect(productPrice).toHaveText(/^\$\d+\.\d{2}$/);

        // Product image should be visible
        await expect(productImage).toBeVisible();
      }

      console.log(
        `${category.name}: ${productCount} products validated`
      );

    });
  }
});
