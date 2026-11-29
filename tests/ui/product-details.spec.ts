
import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Product Details Validation', () => {

  test('TC_013 - Verify product details page', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Click Books category
    await page.getByRole('link', {
      name: 'Books',
      exact: true
    }).click();

    // Step 3: Click first product
    await page.locator('.product-box h2').first().click();

    // Step 4: Verify product details URL
    await expect(page).toHaveURL(/\/products\/\d+$/);

    // Step 5: Verify product image
    const productImage = page.locator('.detail-img');
    await expect(productImage).toBeVisible();
    await expect(productImage).toHaveAttribute('src', /\S+/);

    // Step 6: Verify product name
    const productName = page.locator('.detail-section h3');
    await expect(productName).toBeVisible();
    await expect(productName).not.toBeEmpty();

    // Step 7: Verify product price
    const productPrice = page.locator('.detail-section .price');
    await expect(productPrice).toBeVisible();
    await expect(productPrice).toHaveText(/^\$\d+\.\d{2}$/);

    // Step 8: Verify Add to Cart button
    const addToCartButton = page.getByRole('button', {
      name: 'Add to cart',
      exact: true
    });

    await expect(addToCartButton).toBeVisible();
    await expect(addToCartButton).toBeEnabled();

    // Step 9: Verify description heading
    await expect(
      page.locator('.detail-section h4')
    ).toHaveText('Description');

    // Step 10: Verify product description
    const description = page.locator('.detail-section p');
    await expect(description).toBeVisible();
    await expect(description).not.toBeEmpty();

    // Step 11: Verify Back to Products button
  const backToProducts = page.getByRole('link', {
    name: 'Back to Products'
  });

  await expect(backToProducts).toBeVisible();

    // Step 12: Click Back to Products
  await backToProducts.click();

  // Step 13: Verify navigation to homepage
  await expect(page).toHaveURL(/\/products$/);

  // Step 14: Verify homepage products are displayed
  await expect(page.locator('.product-box').first()).toBeVisible();

  });

});