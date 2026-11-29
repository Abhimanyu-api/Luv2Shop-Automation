import { test, expect } from '@playwright/test';
import { checkoutData } from '../../test-data/checkout-data';

test.describe('Luv2Shop Checkout Validation', () => {

test('TC_024 - Verify checkout form fields', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  // Step 4: Verify customer fields
  await expect(
    page.locator('input[formcontrolname="firstName"]')
  ).toBeVisible();

  await expect(
    page.locator('input[formcontrolname="lastName"]')
  ).toBeVisible();

  await expect(
    page.locator('input[formcontrolname="email"]')
  ).toBeVisible();

  // Step 5: Verify shipping address fields
  const shippingAddress = page.locator('[formgroupname="shippingAddress"]');

  await expect(shippingAddress.locator('select[formcontrolname="country"]')).toBeVisible();
  await expect(shippingAddress.locator('input[formcontrolname="street"]')).toBeVisible();
  await expect(shippingAddress.locator('input[formcontrolname="city"]')).toBeVisible();
  await expect(shippingAddress.locator('select[formcontrolname="state"]')).toBeVisible();
  await expect(shippingAddress.locator('input[formcontrolname="zipCode"]')).toBeVisible();

  // Step 6: Verify billing address fields
  const billingAddress = page.locator('[formgroupname="billingAddress"]');

  await expect(billingAddress.locator('select[formcontrolname="country"]')).toBeVisible();
  await expect(billingAddress.locator('input[formcontrolname="street"]')).toBeVisible();
  await expect(billingAddress.locator('input[formcontrolname="city"]')).toBeVisible();
  await expect(billingAddress.locator('select[formcontrolname="state"]')).toBeVisible();
  await expect(billingAddress.locator('input[formcontrolname="zipCode"]')).toBeVisible();

  // Step 7: Verify billing address checkbox
  await expect(
    page.locator('input[type="checkbox"]')
  ).toBeVisible();

  // Step 8: Verify Stripe card element
  await expect(
    page.locator('#card-element')
  ).toBeVisible();

  // Step 9: Verify Purchase button
  await expect(
    page.getByRole('button', { name: 'Purchase' })
  ).toBeVisible();

});

test('TC_025 - Verify mandatory field validation on checkout page', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  // Step 4: Click Purchase without entering any details
  await page.getByRole('button', {
    name: 'Purchase'
  }).click();

  // Step 5: Verify customer validation messages
  await expect(page.getByText('First Name is required')).toBeVisible();
  await expect(page.getByText('Last Name is required')).toBeVisible();
  await expect(page.getByText('Email is required')).toBeVisible();

  // Step 6: Verify shipping address validation messages
  const shippingAddress = page.locator('[formgroupname="shippingAddress"]');

  await expect(shippingAddress.getByText('Country is required')).toBeVisible();
  await expect(shippingAddress.getByText('Street is required')).toBeVisible();
  await expect(shippingAddress.getByText('City is required')).toBeVisible();
  await expect(shippingAddress.getByText('State is required')).toBeVisible();
  await expect(shippingAddress.getByText('Zip Code is required')).toBeVisible();

  // Step 7: Verify billing address validation messages
  const billingAddress = page.locator('[formgroupname="billingAddress"]');

  await expect(billingAddress.getByText('Country is required')).toBeVisible();
  await expect(billingAddress.getByText('Street is required')).toBeVisible();
  await expect(billingAddress.getByText('City is required')).toBeVisible();
  await expect(billingAddress.getByText('State is required')).toBeVisible();
  await expect(billingAddress.getByText('Zip Code is required')).toBeVisible();

  // Step 8: Verify user remains on checkout page
  await expect(page).toHaveURL(/.*checkout/);

});

test('TC_026 - Verify invalid email validation', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  // Step 4: Enter invalid email
  await page.locator('input[formcontrolname="email"]').fill(checkoutData.invalidCustomer.invalidEmail);

  // Step 5: Click Purchase
  await page.getByRole('button', {
    name: 'Purchase'
  }).click();

  // Step 6: Verify invalid email validation message
  await expect(
    page.getByText('Email must be a valid email address format')
  ).toBeVisible();

  // Step 7: Verify user remains on checkout page
  await expect(page).toHaveURL(/.*checkout/);

});

test('TC_027 - Verify billing address same as shipping address', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  // Step 4: Enter shipping address
  const shippingAddress = page.locator('[formgroupname="shippingAddress"]');

  await shippingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.shippingAddress.street);

  await shippingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.shippingAddress.city);

  await shippingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.shippingAddress.zipCode);

  await shippingAddress.locator('[formcontrolname="country"]')
    .selectOption({ label: checkoutData.shippingAddress.country });

  await shippingAddress.locator('[formcontrolname="state"]')
    .selectOption({ label: checkoutData.shippingAddress.state });

  // Step 5: Enter different billing address
  const billingAddress = page.locator('[formgroupname="billingAddress"]');

  await billingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.billingAddress.street);

  await billingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.billingAddress.city);

  await billingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.billingAddress.zipCode);

  await billingAddress.locator('[formcontrolname="country"]')
    .selectOption({ label: checkoutData.billingAddress.country });

  await billingAddress.locator('[formcontrolname="state"]')
    .selectOption({ label: checkoutData.billingAddress.state });

  // Step 6: Verify billing address is initially different
  await expect(
    billingAddress.locator('[formcontrolname="street"]')
  ).toHaveValue(checkoutData.billingAddress.street);

  await expect(
    billingAddress.locator('[formcontrolname="city"]')
  ).toHaveValue(checkoutData.billingAddress.city);

  // Step 7: Select same billing address checkbox
  const billingCheckbox = page.locator('input[type="checkbox"]');

  await billingCheckbox.check();

  // Step 8: Verify checkbox is selected
  await expect(billingCheckbox).toBeChecked();

  // Step 9: Verify billing street matches shipping street
  await expect(
    billingAddress.locator('[formcontrolname="street"]')
  ).toHaveValue(checkoutData.shippingAddress.street);

  // Step 10: Verify billing city matches shipping city
  await expect(
    billingAddress.locator('[formcontrolname="city"]')
  ).toHaveValue(checkoutData.shippingAddress.city);

  // Step 11: Verify billing ZIP code matches shipping ZIP code
  await expect(
    billingAddress.locator('[formcontrolname="zipCode"]')
  ).toHaveValue(checkoutData.shippingAddress.zipCode);

  // Step 12: Verify billing country matches shipping country
  await expect(
    billingAddress.locator('[formcontrolname="country"]')
      .locator('option:checked')
  ).toHaveText(
    await shippingAddress.locator('[formcontrolname="country"]')
      .locator('option:checked')
      .textContent()
      .then(text => text?.trim() ?? '')
  );

  // Step 13: Verify billing state matches shipping state
  await expect(
    billingAddress.locator('[formcontrolname="state"]')
      .locator('option:checked')
  ).toHaveText(
    await shippingAddress.locator('[formcontrolname="state"]')
      .locator('option:checked')
      .textContent()
      .then(text => text?.trim() ?? '')
  );

});

test('TC_028 - Verify billing address when same address checkbox is unchecked', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  // Step 4: Locate shipping address section
  const shippingAddress = page.locator(
    '[formgroupname="shippingAddress"]'
  );

  // Enter shipping street
  await shippingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.shippingAddress.street);

  // Enter shipping city
  await shippingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.shippingAddress.city);

  // Enter shipping ZIP code
  await shippingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.shippingAddress.zipCode);

  // Step 5: Select shipping country
  const shippingCountry = shippingAddress.locator(
    '[formcontrolname="country"]'
  );

  await shippingCountry.selectOption({
    label: checkoutData.shippingAddress.country
  });

  // Step 6: Wait for shipping state options to load
  const shippingState = shippingAddress.locator(
    '[formcontrolname="state"]'
  );

  await expect(
    shippingState.locator('option').nth(1)
  ).toBeAttached();

  // Select shipping state
  await shippingState.selectOption({
    label: checkoutData.shippingAddress.state
  });

  // Step 7: Locate billing address section
  const billingAddress = page.locator(
    '[formgroupname="billingAddress"]'
  );

  // Enter different billing street
  await billingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.billingAddress.street);

  // Enter different billing city
  await billingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.billingAddress.city);

  // Enter different billing ZIP code
  await billingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.billingAddress.zipCode);

  // Step 8: Select billing country
  const billingCountry = billingAddress.locator(
    '[formcontrolname="country"]'
  );

  await billingCountry.selectOption({
    label: checkoutData.billingAddress.country
  });

  // Step 9: Wait for billing state options to load
  const billingState = billingAddress.locator(
    '[formcontrolname="state"]'
  );

  await expect(
    billingState.locator('option').nth(1)
  ).toBeAttached();

  // Select billing state
  await billingState.selectOption({
    label: checkoutData.billingAddress.state
  });

  // Step 10: Locate same-address checkbox
  const billingCheckbox = page.getByRole('checkbox', {
    name: 'Billing Address same as Shipping Address'
  });

  // Check the checkbox
  await billingCheckbox.check();

  // Step 11: Verify checkbox is checked
  await expect(billingCheckbox).toBeChecked();

  // Step 12: Verify billing street matches shipping street
  await expect(
    billingAddress.locator('[formcontrolname="street"]')
  ).toHaveValue(checkoutData.shippingAddress.street);

  // Verify billing city matches shipping city
  await expect(
    billingAddress.locator('[formcontrolname="city"]')
  ).toHaveValue(checkoutData.shippingAddress.city);

  // Verify billing ZIP matches shipping ZIP
  await expect(
    billingAddress.locator('[formcontrolname="zipCode"]')
  ).toHaveValue(checkoutData.shippingAddress.zipCode);

  // Verify billing country matches shipping country
  await expect(
    billingCountry.locator('option:checked')
  ).toHaveText(
    await shippingCountry.locator('option:checked')
      .textContent()
      .then(text => text?.trim() ?? '')
  );

  // Verify billing state matches shipping state
  await expect(
    billingState.locator('option:checked')
  ).toHaveText(
    await shippingState.locator('option:checked')
      .textContent()
      .then(text => text?.trim() ?? '')
  );

  // Step 13: Uncheck same-address checkbox
  await billingCheckbox.uncheck();

  // Step 14: Verify checkbox is unchecked
  await expect(billingCheckbox).not.toBeChecked();

  // Step 15: Verify billing street is cleared
  await expect(
    billingAddress.locator('[formcontrolname="street"]')
  ).toHaveValue('');

  // Verify billing city is cleared
  await expect(
    billingAddress.locator('[formcontrolname="city"]')
  ).toHaveValue('');

  // Verify billing ZIP is cleared
  await expect(
    billingAddress.locator('[formcontrolname="zipCode"]')
  ).toHaveValue('');

  // Verify billing country is reset
  await expect(billingCountry).toHaveValue('');

  // Verify billing state is reset
  await expect(billingState).toHaveValue('');

});


test('TC_029 - Verify error message when card number is incomplete', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  await expect(page).toHaveURL(/.*checkout/);

  // Step 4: Enter valid customer details
  const customer = page.locator('[formgroupname="customer"]');

  await customer.locator('[formcontrolname="firstName"]')
    .fill(checkoutData.customer.firstName);

  await customer.locator('[formcontrolname="lastName"]')
    .fill(checkoutData.customer.lastName);

  await customer.locator('[formcontrolname="email"]')
    .fill(checkoutData.customer.email);

  // Step 5: Enter shipping address
  const shippingAddress = page.locator(
    '[formgroupname="shippingAddress"]'
  );

  await shippingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.shippingAddress.street);

  await shippingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.shippingAddress.city);

  await shippingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.shippingAddress.zipCode);

  // Select shipping country
  const shippingCountry = shippingAddress.locator(
    '[formcontrolname="country"]'
  );

  await shippingCountry.selectOption({
    label: checkoutData.shippingAddress.country
  });

  // Wait for state options to load
  const shippingState = shippingAddress.locator(
    '[formcontrolname="state"]'
  );

  await expect(
    shippingState.locator('option').nth(1)
  ).toBeAttached();

  // Select shipping state
  await shippingState.selectOption({
    label: checkoutData.shippingAddress.state
  });

  // Step 6: Verify shipping address details
  await expect(
    shippingAddress.locator('[formcontrolname="street"]')
  ).toHaveValue(checkoutData.shippingAddress.street);

  await expect(
    shippingAddress.locator('[formcontrolname="city"]')
  ).toHaveValue(checkoutData.shippingAddress.city);

  await expect(
    shippingAddress.locator('[formcontrolname="zipCode"]')
  ).toHaveValue(checkoutData.shippingAddress.zipCode);

  // Step 7: Select same billing address checkbox
  const billingCheckbox = page.getByRole('checkbox', {
    name: 'Billing Address same as Shipping Address'
  });

  await billingCheckbox.check();

  await expect(billingCheckbox).toBeChecked();

  // Step 8: Locate Stripe card number field
  const cardFrame = page.frameLocator('iframe[title="Secure card payment input frame"]');

  const cardNumber = cardFrame.getByRole('textbox', {
    name: 'Credit or debit card number'
  });

  // Verify card number field is visible
  await expect(cardNumber).toBeVisible();

  // Keep card number empty
  await expect(cardNumber).toHaveValue('');

  // Step 9: Click Purchase without entering card details
  await page.getByRole('button', {
    name: 'Purchase',
    exact: true
  }).click();

  // Step 10: Verify payment error dialog
  const errorDialog = page.getByRole('dialog');

  await expect(errorDialog).toBeVisible();

  // Verify error heading
  await expect(
    errorDialog.locator('#purchase-error-title')
  ).toHaveText('We couldn’t place your order');

  // Verify incomplete card number error message
  await expect(
    errorDialog.locator('.purchase-dialog-message')
  ).toHaveText('Your card number is incomplete.');

  // Step 11: Verify Return to checkout button
  await expect(
    errorDialog.getByRole('button', {
      name: 'Return to checkout'
    })
  ).toBeVisible();

});


test('TC_030 - Verify successful order placement with valid payment details', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  // Step 2: Add first product to cart
  const firstProduct = page.locator('.product-box').first();

  await firstProduct.getByRole('button', {
    name: 'Add to cart',
    exact: true
  }).click();

  // Step 3: Navigate to checkout
  await page.locator('a[href="/cart-details"]').click();
  await page.locator('.cart-checkout-btn').click();

  await expect(page).toHaveURL(/.*checkout/);

  // Step 4: Enter valid customer details
  const customer = page.locator('[formgroupname="customer"]');

  await customer.locator('[formcontrolname="firstName"]')
    .fill(checkoutData.customer.firstName);

  await customer.locator('[formcontrolname="lastName"]')
    .fill(checkoutData.customer.lastName);

  await customer.locator('[formcontrolname="email"]')
    .fill(checkoutData.customer.email);

  // Step 5: Enter valid shipping address
  const shippingAddress = page.locator(
    '[formgroupname="shippingAddress"]'
  );

  await shippingAddress.locator('[formcontrolname="street"]')
    .fill(checkoutData.shippingAddress.street);

  await shippingAddress.locator('[formcontrolname="city"]')
    .fill(checkoutData.shippingAddress.city);

  await shippingAddress.locator('[formcontrolname="zipCode"]')
    .fill(checkoutData.shippingAddress.zipCode);

  // Select shipping country
  const shippingCountry = shippingAddress.locator(
    '[formcontrolname="country"]'
  );

  await shippingCountry.selectOption({
    label: checkoutData.shippingAddress.country
  });

  // Wait for state options to load
  const shippingState = shippingAddress.locator(
    '[formcontrolname="state"]'
  );

  await expect(
    shippingState.locator('option').nth(1)
  ).toBeAttached();

  // Select shipping state
  await shippingState.selectOption({
    label: checkoutData.shippingAddress.state
  });

  // Step 6: Copy shipping address to billing
  const billingCheckbox = page.getByRole('checkbox', {
    name: 'Billing Address same as Shipping Address'
  });

  await billingCheckbox.check();

  await expect(billingCheckbox).toBeChecked();

  // Step 7: Locate Stripe card fields
  const cardFrame = page.frameLocator(
    'iframe[title="Secure card payment input frame"]'
  );

  const cardNumber = cardFrame.getByRole('textbox', {
    name: 'Credit or debit card number'
  });

  const expiryDate = cardFrame.getByRole('textbox', {
    name: 'Credit or debit card expiration date'
  });

  const cvc = cardFrame.getByRole('textbox', {
    name: 'Credit or debit card CVC/CVV'
  });

  // Step 8: Enter valid test card number
  await cardNumber.fill(checkoutData.payment.testCardNumber);

  // Step 9: Enter valid future expiry date
  await expiryDate.fill(
    `${checkoutData.payment.expiryMonth}/${checkoutData.payment.expiryYear}`
  );

  // Step 10: Enter valid CVC
  await cvc.fill(checkoutData.payment.cvc);

  // Step 11: Verify card number (ignore formatting spaces)
  await expect.poll(async () => {
    const value = await cardNumber.inputValue();
    return value.replace(/\s/g, '');
  }).toBe(checkoutData.payment.testCardNumber);

  // Verify expiry date (ignore formatting spaces)
  await expect.poll(async () => {
    const value = await expiryDate.inputValue();
    return value.replace(/\s/g, '');
  }).toBe(
    `${checkoutData.payment.expiryMonth}/${checkoutData.payment.expiryYear}`
  );

  // Verify CVC
  await expect(cvc).toHaveValue(checkoutData.payment.cvc);

  // Step 12: Click Purchase
  await page.getByRole('button', {
    name: 'Purchase',
    exact: true
  }).click();

  // Step 13: Verify successful order confirmation dialog
  const successDialog = page.getByRole('dialog');

  await expect(successDialog).toBeVisible();

  // Verify success heading
  await expect(
    successDialog.locator('#purchase-success-title')
  ).toHaveText('Thank you for your purchase!');

  // Step 14: Verify successful order message
  await expect(
    successDialog.locator('.purchase-dialog-message')
  ).toHaveText('Your order has been placed successfully.');

  // Step 15: Verify tracking number is generated
  const trackingNumber = successDialog.locator(
    '.tracking-number strong'
  );

  await expect(trackingNumber).toBeVisible();
  await expect(trackingNumber).not.toBeEmpty();

  // Step 16: Click Continue Shopping
  await successDialog.getByRole('button', {
    name: 'Continue shopping'
  }).click();

  // Step 17: Verify user is redirected to homepage
  await expect(page).toHaveURL(/\/products$/);

  // Verify homepage products are displayed
  await expect(
    page.locator('.product-box').first()
  ).toBeVisible();

});


});
