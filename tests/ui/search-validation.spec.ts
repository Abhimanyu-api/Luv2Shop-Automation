import { test, expect, Page } from '@playwright/test';

// Common search function
async function performSearch(page: Page, searchTerm: string) {
  const searchInput = page.getByPlaceholder(
    'Search for products ...'
  );

  const searchButton = page.getByRole('button', {
    name: 'Search',
    exact: true
  });

  await searchInput.fill(searchTerm);
  await searchButton.click();
}

// Search test suite
test.describe('Luv2Shop Search Functionality', () => {

  // TC_031 - Search using an exact product name
  test('TC_031 - Verify search using an exact product name', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search using exact product name
    const productName = 'Become a Guru in JavaScript';

    await performSearch(page, productName);

    // Step 3: Locate search results
    const productCards = page.locator('.product-box');

    // Step 4: Verify matching product is displayed
    await expect(
      productCards.filter({ hasText: productName })
    ).toHaveCount(1);

    // Step 5: Verify correct product name
    await expect(
      productCards.filter({ hasText: productName })
    ).toContainText(productName);

  });


  // TC_032 - Search using a partial product name
  test('TC_032 - Verify search using a partial product name', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search using partial product name
    await performSearch(page, 'JavaScript');

    // Step 3: Locate search results
    const productCards = page.locator('.product-box');

    // Step 4: Verify at least one matching product is displayed
    await expect(productCards.first()).toBeVisible();

    // Step 5: Verify displayed products contain the search keyword
    const productNames = await productCards.allTextContents();

    expect(productNames.length).toBeGreaterThan(0);

    for (const product of productNames) {
      expect(product).toMatch(/JavaScript/i);
    }

  });


  // TC_033 - Search using an invalid product name
  test('TC_033 - Verify search using an invalid product name', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search using invalid product name
    await performSearch(page, 'XYZ123InvalidProduct');

    // Step 3: Verify no products found message
    await expect(
      page.getByRole('alert')
    ).toHaveText('No products found.');

    // Step 4: Verify product cards are not displayed
    await expect(
      page.locator('.product-box')
    ).toHaveCount(0);

  });


  // TC_034 - Search using uppercase and lowercase product names
  test('TC_034 - Verify search is case-insensitive', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search using lowercase keyword
    await performSearch(page, 'javascript');

    const productCards = page.locator('.product-box');

    // Step 3: Verify matching results
    await expect(productCards.first()).toBeVisible();

    const lowercaseResults = await productCards.allTextContents();

    expect(lowercaseResults.length).toBeGreaterThan(0);

    for (const product of lowercaseResults) {
      expect(product).toMatch(/javascript/i);
    }

    // Step 4: Search using uppercase keyword
    await performSearch(page, 'JAVASCRIPT');

    // Step 5: Verify matching results again
    await expect(productCards.first()).toBeVisible();

    const uppercaseResults = await productCards.allTextContents();

    expect(uppercaseResults.length).toBeGreaterThan(0);

    for (const product of uppercaseResults) {
      expect(product).toMatch(/javascript/i);
    }

  });


  // TC_035 - Search with an empty search field
  test('TC_035 - Verify application behavior when search field is empty', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Locate search field and button
    const searchInput = page.getByPlaceholder(
      'Search for products ...'
    );

    const searchButton = page.getByRole('button', {
      name: 'Search',
      exact: true
    });

    // Step 3: Keep search field empty
    await searchInput.clear();

    // Step 4: Click Search without entering any value
    await searchButton.click();

    // Step 5: Verify search field remains empty
    await expect(searchInput).toHaveValue('');

    // Step 6: Verify the application displays a valid result state
    const productCards = page.locator('.product-box');
    const noProductsMessage = page.getByRole('alert');

    await expect.poll(async () => {
      return (
        await productCards.count() > 0 ||
        await noProductsMessage.isVisible()
      );
    }).toBeTruthy();

  });


  // TC_036 - Search with spaces before and after product name
  test('TC_036 - Verify search with leading and trailing spaces', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search using spaces around the keyword
    await performSearch(page, '  JavaScript  ');

    // Step 3: Locate search results
    const productCards = page.locator('.product-box');

    // Step 4: Verify matching products are displayed
    await expect(productCards.first()).toBeVisible();

    // Step 5: Verify results contain the expected keyword
    const productNames = await productCards.allTextContents();

    expect(productNames.length).toBeGreaterThan(0);

    for (const product of productNames) {
      expect(product).toMatch(/JavaScript/i);
    }

  });


  // TC_037 - Perform another search after a previous search
test('TC_037 - Verify multiple searches without refreshing the page', async ({ page }) => {

  // Step 1: Open homepage
  await page.goto('/');

  const productCards = page.locator('.product-box');

  // Step 2: Perform first search
  await performSearch(page, 'JavaScript');

  // Step 3: Verify first search results
  await expect(productCards.first()).toBeVisible();

  const firstSearchResults = await productCards.allTextContents();

  expect(firstSearchResults.length).toBeGreaterThan(0);

  for (const product of firstSearchResults) {
    expect(product).toMatch(/JavaScript/i);
  }

  // Step 4: Perform second search without refreshing
  await performSearch(page, 'Python');

  // Step 5: Wait until Python results are displayed
  await expect(
    productCards.filter({ hasText: 'Crash Course in Python' })
  ).toBeVisible();

  // Step 6: Verify second search results
  const secondSearchResults = await productCards.allTextContents();

  expect(secondSearchResults.length).toBeGreaterThan(0);

  for (const product of secondSearchResults) {
    expect(product).toMatch(/Python/i);
  }

  // Step 7: Verify old JavaScript results are removed
  await expect(
    productCards.filter({ hasText: 'JavaScript' })
  ).toHaveCount(0);

});


  // TC_038 - Open a product from search results
  test('TC_038 - Verify navigation to product details from search results', async ({ page }) => {

    // Step 1: Open homepage
    await page.goto('/');

    // Step 2: Search for a product
    const productName = 'Become a Guru in JavaScript';

    await performSearch(page, productName);

    // Step 3: Locate the matching product card
    const productCard = page.locator('.product-box').filter({
      hasText: productName
    });

    await expect(productCard).toBeVisible();

    // Step 4: Locate the product link
    const productLink = productCard.getByRole('link', {
      name: productName,
      exact: true
    });

    // Step 5: Verify product link destination
    await expect(productLink).toHaveAttribute(
      'href',
      '/products/2'
    );

    // Step 6: Click the product name
    await productLink.click();

    // Step 7: Verify navigation to product details page
    await expect(page).toHaveURL(/\/products\/2$/);

    // Step 8: Verify correct product name on details page
    await expect(
      page.getByText(productName, { exact: true }).first()
    ).toBeVisible();

  });

});