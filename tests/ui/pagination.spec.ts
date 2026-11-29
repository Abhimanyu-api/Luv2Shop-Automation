
import { test, expect } from '@playwright/test';
import { PaginationPage } from '../../pages/pagination.page';
import paginationData from '../../test-data/pagination-data.json';

test.describe('Luv2Shop Pagination Testing', () => {

  test('TC_052 - Verify pagination is displayed', async ({ page }) => {

    const paginationPage = new PaginationPage(page);

    // Step 1: Open Products page
    await page.goto('/');

    // Step 2: Verify pagination is visible
    await expect(paginationPage.pagination).toBeVisible();

    // Step 3: Verify pagination controls
    await expect(paginationPage.firstButton).toBeVisible();
    await expect(paginationPage.previousButton).toBeVisible();
    await expect(paginationPage.nextButton).toBeVisible();
    await expect(paginationPage.lastButton).toBeVisible();

    // Step 4: Verify first page is active
    await expect(paginationPage.activePage).toContainText('1');

    // Step 5: Verify products are displayed
    expect(await paginationPage.getProductCount()).toBeGreaterThan(0);

    // Step 6: Verify default page size
    await expect(paginationPage.pageSizeDropdown)
      .toHaveValue(String(paginationData.defaultPageSize));

    // Step 7: Verify Previous and First are disabled
    expect(await paginationPage.isPreviousDisabled()).toBe(true);
    expect(await paginationPage.isNextDisabled()).toBe(false);

  });


test('TC_053 - Verify navigation to the next page', async ({ page }) => {

  const paginationPage = new PaginationPage(page);

  // Step 1: Open Products page
  await page.goto('/');

  // Step 2: Verify user is on page 1
  await expect(paginationPage.activePage).toContainText('1');

  // Step 3: Capture products displayed on page 1
  const firstPageProducts = await paginationPage.getProductNames();

  expect(firstPageProducts.length).toBeGreaterThan(0);

  // Step 4: Verify Next button is enabled
  expect(await paginationPage.isNextDisabled()).toBe(false);

  // Step 5: Click Next
  await paginationPage.goToNextPage();

  // Step 6: Verify page 2 becomes active
  await expect(paginationPage.activePage).toContainText('2');

  // Step 7: Verify Previous button is enabled
  expect(await paginationPage.isPreviousDisabled()).toBe(false);

  // Step 8: Verify products are updated
  await expect.poll(
    () => paginationPage.getProductNames()
  ).not.toEqual(firstPageProducts);

});

 // TC_054 - Verify Previous page navigation
  test('TC_054 - Verify navigation to previous page', async ({ page }) => {

    const pagination = new PaginationPage(page);

    await page.goto('/');

    // Navigate to page 2
    await pagination.goToNextPage();

    await expect.poll(
      () => pagination.getActivePageNumber()
    ).toBe('2');

    // Navigate back to page 1
    await pagination.goToPreviousPage();

    await expect.poll(
      () => pagination.getActivePageNumber()
    ).toBe('1');

    expect(await pagination.isPreviousDisabled()).toBe(true);

  });


  // TC_055 - Verify First page navigation
  test('TC_055 - Verify navigation to first page', async ({ page }) => {

    const pagination = new PaginationPage(page);

    await page.goto('/');

    // Navigate directly to last page
    await pagination.goToLastPage();

    await expect.poll(
      () => pagination.isNextDisabled()
    ).toBe(true);

    // Navigate to first page
    await pagination.goToFirstPage();

    await expect.poll(
      () => pagination.getActivePageNumber()
    ).toBe('1');

    expect(await pagination.isFirstDisabled()).toBe(true);
    expect(await pagination.isPreviousDisabled()).toBe(true);

  });


  // TC_056 - Verify Last page navigation
  test('TC_056 - Verify navigation to last page', async ({ page }) => {

    const pagination = new PaginationPage(page);

    await page.goto('/');

    // Navigate to last page
    await pagination.goToLastPage();

    // Verify Next and Last are disabled
    await expect.poll(
      () => pagination.isNextDisabled()
    ).toBe(true);

    expect(await pagination.isLastDisabled()).toBe(true);

    // Verify products are displayed on last page
    expect(await pagination.getProductCount()).toBeGreaterThan(0);

    // Verify active page is not the first page
    expect(await pagination.getActivePageNumber()).not.toBe('1');

  });


  // TC_057 - Verify products change between pages
  
test('TC_057 - Verify products change when navigating between pages', async ({ page }) => {

  const pagination = new PaginationPage(page);

  // Step 1: Open Products page
  await page.goto('/');

  // Step 2: Capture first page product names
  const firstPageProducts = await pagination.getProductNames();

  expect(firstPageProducts.length).toBeGreaterThan(0);

  // Step 3: Navigate to next page
  await pagination.goToNextPage();

  // Step 4: Verify page 2 is active
  await expect.poll(
    () => pagination.getActivePageNumber()
  ).toBe('2');

  // Step 5: Wait until product list changes
  await expect.poll(
    () => pagination.getProductNames()
  ).not.toEqual(firstPageProducts);

  // Step 6: Capture second page product names
  const secondPageProducts = await pagination.getProductNames();

  expect(secondPageProducts.length).toBeGreaterThan(0);

  // Step 7: Verify product lists are different
  expect(secondPageProducts).not.toEqual(firstPageProducts);

});


  // TC_058 - Verify no duplicate products across pages
  test('TC_058 - Verify no duplicate products across pagination pages', async ({ page }) => {

    const pagination = new PaginationPage(page);

    await page.goto('/');

    const allProductNames: string[] = [];

    // Collect products from every page
    while (true) {

      const currentProducts = await pagination.getProductNames();

      allProductNames.push(...currentProducts);

      // Stop when Last page is reached
      if (await pagination.isNextDisabled()) {
        break;
      }

      const currentPage = Number(
        await pagination.getActivePageNumber()
      );

      await pagination.goToNextPage();

      await expect.poll(
        () => pagination.getActivePageNumber()
      ).toBe(String(currentPage + 1));

    }

    // Verify that products were collected
    expect(allProductNames.length).toBeGreaterThan(0);

    // Verify there are no duplicate product names
    const uniqueProductNames = new Set(allProductNames);

    expect(uniqueProductNames.size).toBe(allProductNames.length);

  });


  // TC_059 - Verify pagination boundary conditions
  test('TC_059 - Verify pagination boundary conditions', async ({ page }) => {

    const pagination = new PaginationPage(page);

    await page.goto('/');

    // Verify first page boundary
    expect(await pagination.isFirstDisabled()).toBe(true);
    expect(await pagination.isPreviousDisabled()).toBe(true);

    const firstPage = await pagination.getActivePageNumber();

    expect(firstPage).toBe('1');

    // Verify Next is available
    expect(await pagination.isNextDisabled()).toBe(false);

    // Navigate to last page
    await pagination.goToLastPage();

    await expect.poll(
      () => pagination.isNextDisabled()
    ).toBe(true);

    // Verify last page boundary
    expect(await pagination.isLastDisabled()).toBe(true);

    const lastPage = await pagination.getActivePageNumber();

    expect(Number(lastPage)).toBeGreaterThan(1);

    // Verify products remain displayed
    expect(await pagination.getProductCount()).toBeGreaterThan(0);

  });


  // TC_060 - Verify page size and product count consistency
  
test('TC_060 - Verify page size and product count consistency', async ({ page }) => {

  const pagination = new PaginationPage(page);

  // Step 1: Open Products page
  await page.goto('/');

  // Step 2: Read supported page sizes from test data
  for (const pageSize of paginationData.supportedPageSizes) {

    // Step 3: Select page size
    await pagination.selectPageSize(pageSize);

    // Step 4: Verify selected page size
    await expect(pagination.pageSizeDropdown)
      .toHaveValue(String(pageSize));

    // Step 5: Verify pagination resets to page 1
    await expect.poll(
      () => pagination.getActivePageNumber()
    ).toBe('1');

    // Step 6: Wait until product count updates
    await expect.poll(
      () => pagination.getProductCount()
    ).toBeLessThanOrEqual(pageSize);

    // Step 7: Capture actual product count
    const productCount = await pagination.getProductCount();

    // Step 8: Verify products are displayed
    expect(productCount).toBeGreaterThan(0);

    // Step 9: Verify product count does not exceed page size
    expect(productCount).toBeLessThanOrEqual(pageSize);

  }

});

});
