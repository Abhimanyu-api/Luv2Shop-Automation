
import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Cart Page Validation', () => {

  test('TC_016 - Verify product details in cart page', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Identify first product
    const firstProduct = page.locator('.product-box').first();

    // Step 3: Capture product name and price
    const productName = (await firstProduct.locator('h2').innerText()).trim();
    const productPrice = (await firstProduct.locator('.price').innerText()).trim();

    console.log('Selected Product:', productName);
    console.log('Selected Price:', productPrice);

    // Step 4: Add product to cart
    await firstProduct.getByRole('button', {
      name: 'Add to cart',
      exact: true
    }).click();

    // Step 5: Navigate to cart page
    await page.locator('a[href="/cart-details"]').click();

    // Step 6: Verify cart URL
    await expect(page).toHaveURL(/\/cart-details$/);

    // Step 7: Identify the cart row containing our product
    const productRow = page.locator('table.table-bordered tr')
      .filter({ hasText: productName });

    await expect(productRow).toBeVisible();

    // Step 8: Verify product name
    await expect(
      productRow.locator('td').nth(1).locator('p').nth(0)
    ).toHaveText(productName);

    // Step 9: Verify product price
    await expect(
      productRow.locator('td').nth(1).locator('p').nth(1)
    ).toHaveText(productPrice);

    // Step 10: Verify product image
    await expect(
      productRow.locator('td img')
    ).toBeVisible();

    // Step 11: Verify product quantity
    await expect(
      productRow.locator('.items .row .col.ml-4.mr-2')
    ).toHaveText('1');

    // Step 12: Verify product subtotal
    await expect(
      productRow.locator('td:nth-child(3) p.mt-2')
    ).toContainText(productPrice);

    console.log('Cart product details validated successfully');

  });



test('TC_017 - Verify quantity increase in cart', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select the first product
  const firstProduct = page.locator('.product-box').first();

  // Capture product name and price BEFORE navigation
  const productName = (await firstProduct.locator('h2').innerText()).trim();

  const productPriceText = (await firstProduct.locator('.price').innerText()).trim();
  const productPrice = Number(productPriceText.replace('$', ''));

  // Step 3: Add product to cart
  await firstProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 4: Open cart page
  await page.locator('a[href="/cart-details"]').click();

  await expect(page).toHaveURL(/\/cart-details$/);

  // Step 5: Identify product row using captured product name
  const productRow = page.locator('table.table-bordered tr')
    .filter({ hasText: productName });

  await expect(productRow).toBeVisible();

  // Step 6: Verify initial quantity
  const quantity = productRow.locator('.items .row .col.ml-4.mr-2');

  await expect(quantity).toHaveText('1');

  // Step 7: Click plus button
  await productRow.locator('.items button').nth(0).click();

  // Step 8: Verify quantity becomes 2
  await expect(quantity).toHaveText('2');

  // Step 9: Verify updated subtotal
  const expectedSubtotal = (productPrice * 2).toFixed(2);

  await expect(
    productRow.locator('td:nth-child(3) p.mt-2')
  ).toContainText(expectedSubtotal);

});


test('TC_018 - Verify quantity decrease in cart', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select the first product
  const firstProduct = page.locator('.product-box').first();

  // Capture product name and price
  const productName = (await firstProduct.locator('h2').innerText()).trim();

  const productPriceText = (await firstProduct.locator('.price').innerText()).trim();
  const productPrice = Number(productPriceText.replace('$', ''));

  // Step 3: Add product to cart
  await firstProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 4: Open cart page
  await page.locator('a[href="/cart-details"]').click();

  await expect(page).toHaveURL(/\/cart-details$/);

  // Step 5: Identify product row
  const productRow = page.locator('table.table-bordered tr')
    .filter({ hasText: productName });

  await expect(productRow).toBeVisible();

  // Step 6: Increase quantity from 1 to 2
  const quantity = productRow.locator('.items .row .col.ml-4.mr-2');

  await productRow.locator('.items button').nth(0).click();

  await expect(quantity).toHaveText('2');

  // Step 7: Decrease quantity from 2 to 1
  await productRow.locator('.items button').nth(1).click();

  await expect(quantity).toHaveText('1');

  // Step 8: Verify subtotal returns to original price
  await expect(
    productRow.locator('td:nth-child(3) p.mt-2')
  ).toContainText(productPriceText);

  // Step 9: Verify total cart price
  await expect(
    page.locator('p').filter({ hasText: 'Total Price:' })
  ).toContainText(productPriceText);

});


test('TC_019 - Verify product removal when quantity reaches zero', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select the first product
  const firstProduct = page.locator('.product-box').first();

  const productName = (await firstProduct.locator('h2').innerText()).trim();

  // Step 3: Add product to cart
  await firstProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 4: Open cart page
  await page.locator('a[href="/cart-details"]').click();

  await expect(page).toHaveURL(/\/cart-details$/);

  // Step 5: Identify product row
  const productRow = page.locator('table.table-bordered tr')
    .filter({ hasText: productName });

  await expect(productRow).toBeVisible();

  // Step 6: Verify initial quantity is 1
  const quantity = productRow.locator('.items .row .col.ml-4.mr-2');

  await expect(quantity).toHaveText('1');

  // Step 7: Click minus button
  await productRow.locator('.items button').nth(1).click();

  // Step 8: Verify product is removed
  await expect(productRow).toHaveCount(0);

  // Step 9: Verify empty cart message
  await expect(
    page.locator('.alert.alert-warning')
  ).toHaveText('Your shopping cart is empty.');

});
test('TC_020 - Verify cart total with multiple products', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Identify first product
  const firstProduct = page.locator('.product-box').nth(0);

  const firstProductName = (await firstProduct.locator('h2').innerText()).trim();
  const firstPriceText = (await firstProduct.locator('.price').innerText()).trim();
  const firstPrice = Number(firstPriceText.replace('$', ''));

  // Step 3: Add first product to cart
  await firstProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 4: Identify second product
  const secondProduct = page.locator('.product-box').nth(1);

  const secondProductName = (await secondProduct.locator('h2').innerText()).trim();
  const secondPriceText = (await secondProduct.locator('.price').innerText()).trim();
  const secondPrice = Number(secondPriceText.replace('$', ''));

  // Step 5: Add second product to cart
  await secondProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 6: Open cart page
  await page.locator('a[href="/cart-details"]').click();

  await expect(page).toHaveURL(/\/cart-details$/);

  // Step 7: Verify both products are present
  const firstProductRow = page.locator('table.table-bordered tr')
    .filter({ hasText: firstProductName });

  const secondProductRow = page.locator('table.table-bordered tr')
    .filter({ hasText: secondProductName });

  await expect(firstProductRow).toBeVisible();
  await expect(secondProductRow).toBeVisible();

  // Step 8: Verify total quantity
  await expect(
    page.locator('p').filter({ hasText: 'Total Quantity:' })
  ).toHaveText('Total Quantity: 2');

  // Step 9: Calculate expected total price
  const expectedTotal = (firstPrice + secondPrice).toFixed(2);

  // Step 10: Verify total cart price
  await expect(
    page.locator('p').filter({ hasText: 'Total Price:' })
  ).toContainText(expectedTotal);

});


test('TC_021 - Verify remove button functionality', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Identify first product
  const firstProduct = page.locator('.product-box').nth(0);

  const firstProductName = (await firstProduct.locator('h2').innerText()).trim();

  // Step 3: Identify second product
  const secondProduct = page.locator('.product-box').nth(1);

  const secondProductName = (await secondProduct.locator('h2').innerText()).trim();

  const secondPriceText = (await secondProduct.locator('.price').innerText()).trim();

  // Step 4: Add first product to cart
  await firstProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 5: Add second product to cart
  await secondProduct
    .getByRole('button', { name: 'Add to cart', exact: true })
    .click();

  // Step 6: Open cart page
  await page.locator('a[href="/cart-details"]').click();

  await expect(page).toHaveURL(/\/cart-details$/);

  // Step 7: Identify both product rows
  const firstProductRow = page.locator('table.table-bordered tr')
    .filter({ hasText: firstProductName });

  const secondProductRow = page.locator('table.table-bordered tr')
    .filter({ hasText: secondProductName });

  // Step 8: Verify both products are present
  await expect(firstProductRow).toBeVisible();
  await expect(secondProductRow).toBeVisible();

  // Step 9: Click Remove for first product
  await firstProductRow.getByRole('button', {
    name: 'Remove',
    exact: true
  }).click();

  // Step 10: Verify first product is removed
  await expect(firstProductRow).toHaveCount(0);

  // Step 11: Verify second product remains
  await expect(secondProductRow).toBeVisible();

  // Step 12: Verify total quantity
  await expect(
    page.locator('p').filter({ hasText: 'Total Quantity:' })
  ).toHaveText('Total Quantity: 1');

  // Step 13: Verify total price
  await expect(
    page.locator('p').filter({ hasText: 'Total Price:' })
  ).toContainText(secondPriceText);

});


test('TC_022 - Verify cart persistence after browser refresh', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Select first product
  const firstProduct = page.locator('.product-box').first();

  // Capture product name before navigation
  const productName = (await firstProduct.locator('h2').innerText()).trim();

  // Step 3: Add product to cart
  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 4: Navigate to cart page
  await page.locator('a[href="/cart-details"]').click();

  // Step 5: Verify product is initially displayed
  const productRow = page.locator('table.table-bordered tr')
    .filter({ hasText: productName });

  await expect(productRow).toHaveCount(1);

  // Step 6: Refresh browser
  await page.reload();

  // Step 7: Verify product remains after refresh
  const refreshedProductRow = page.locator('table.table-bordered tr')
    .filter({ hasText: productName });

  await expect(refreshedProductRow).toHaveCount(1);

  // Step 8: Verify quantity remains 1
  await expect(
    refreshedProductRow.locator('.items .row .col.ml-4.mr-2')
  ).toHaveText('1');

});


test('TC_023 - Verify guest user can access checkout page', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Verify user is logged out
  await expect(
    page.getByRole('button', { name: 'Login' })
  ).toBeVisible();

  // Step 3: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 4: Navigate to cart page
  await page.locator('a[href="/cart-details"]').click();

  // Step 5: Click Checkout
  await page.locator('.cart-checkout-btn').click();

  // Step 6: Verify checkout URL
  await expect(page).toHaveURL(/\/checkout$/);

  // Step 7: Verify checkout sections
  await expect(page.getByRole('heading', { name: 'Customer' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Shipping Address' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Billing Address' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Credit or Debit Card' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Review Your Order' })).toBeVisible();

  // Step 8: Verify Purchase button
  await expect(
    page.getByRole('button', { name: 'Purchase' })
  ).toBeVisible();

});



});
