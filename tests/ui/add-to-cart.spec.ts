
import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Add to Cart Validation', () => {

  test('TC_014 - Add product to cart from homepage', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Identify first product
    const firstProduct = page.locator('.product-box').first();

    // Step 3: Capture product name and price
    const productName = await firstProduct.locator('h2').innerText();
    const productPrice = await firstProduct.locator('.price').innerText();

    const selectedProductPrice = Number(
      productPrice.replace('$', '').trim()
    );

    console.log('Selected Product:', productName);
    console.log('Product Price:', selectedProductPrice);

    // Step 4: Capture initial cart quantity
    const cartCount = page.locator('.total span');

    const initialCartCount = Number(
      await cartCount.innerText()
    );

    // Step 5: Capture initial cart total
    const cartTotal = page.locator('.total');

    const initialCartTotalText = await cartTotal.innerText();

    const initialCartTotal = Number(
      initialCartTotalText.match(/\$\d+\.\d{2}/)?.[0].replace('$', '')
    );

    console.log('Initial Cart Quantity:', initialCartCount);
    console.log('Initial Cart Total:', initialCartTotal);

    // Step 6: Click Add to Cart
    const addToCartButton = firstProduct.getByRole('button', {
      name: 'Add to cart',
      exact: true
    });

    await expect(addToCartButton).toBeVisible();
    await expect(addToCartButton).toBeEnabled();

    await addToCartButton.click();

    // Step 7: Verify cart quantity increased by 1
    await expect(cartCount).toHaveText(
      String(initialCartCount + 1)
    );

    // Step 8: Verify cart total increased by product price
    const expectedCartTotal = initialCartTotal + selectedProductPrice;

    await expect(cartTotal).toContainText(
      `$${expectedCartTotal.toFixed(2)}`
    );

    console.log('Updated Cart Quantity:', await cartCount.innerText());
    console.log('Updated Cart Total:', await cartTotal.innerText());

  });


  test('TC_015 - Add product to cart from product details page', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Identify first product
  const firstProduct = page.locator('.product-box').first();

  // Step 3: Capture product name and price
  const productName = await firstProduct.locator('h2').innerText();
  const productPrice = await firstProduct.locator('.price').innerText();

  const selectedProductPrice = Number(
    productPrice.replace('$', '').trim()
  );

  console.log('Selected Product:', productName);
  console.log('Product Price:', selectedProductPrice);

  // Step 4: Capture initial cart quantity
  const cartCount = page.locator('.total span');

  const initialCartCount = Number(
    await cartCount.innerText()
  );

  // Step 5: Capture initial cart total
  const cartTotal = page.locator('.total');

  const initialCartTotalText = await cartTotal.innerText();

  const initialCartTotal = Number(
    initialCartTotalText.match(/\$\d+\.\d{2}/)?.[0].replace('$', '')
  );

  // Step 6: Click product name
  await firstProduct.locator('h2').click();

  // Step 7: Verify product details page
  await expect(page).toHaveURL(/\/products\/\d+$/);

  await expect(
    page.locator('.detail-section h3')
  ).toHaveText(productName);

  // Step 8: Click Add to Cart on product details page
  const addToCartButton = page.getByRole('button', {
    name: 'Add to cart',
    exact: true
  });

  await expect(addToCartButton).toBeVisible();
  await expect(addToCartButton).toBeEnabled();

  await addToCartButton.click();

  // Step 9: Verify cart quantity increased by 1
  await expect(cartCount).toHaveText(
    String(initialCartCount + 1)
  );

  // Step 10: Verify cart total increased by product price
  const expectedCartTotal = initialCartTotal + selectedProductPrice;

  await expect(cartTotal).toContainText(
    `$${expectedCartTotal.toFixed(2)}`
  );

  console.log('Updated Cart Quantity:', await cartCount.innerText());
  console.log('Updated Cart Total:', await cartTotal.innerText());

});


});
