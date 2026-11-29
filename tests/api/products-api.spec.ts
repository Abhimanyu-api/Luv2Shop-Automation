
import { test, expect } from '@playwright/test';

test.describe('Luv2Shop Products API Testing', () => {

  // TC_061 - Verify GET Products API

  test('TC_061 - Verify GET Products API', async ({ request }) => {

    // Step 1: Send GET request
    const response = await request.get(
      `${process.env.API_BASE_URL}/api/products`
    );

    // Step 2: Verify HTTP status
    expect(response.status()).toBe(200);

    // Step 3: Read response body
    const responseBody = await response.json();

    console.log(
  'FIRST PRODUCT:',
  JSON.stringify(responseBody._embedded.products[0], null, 2)
);

    // Step 4: Verify products are returned
    expect(responseBody._embedded.products.length)
      .toBeGreaterThan(0);

    // Step 5: Verify product ID exists
    expect(responseBody._embedded.products[0].id)
      .toBeDefined();

    console.log('API Status:', response.status());
    console.log('Total Products:', responseBody._embedded.products.length);

  });

  // TC_062 - Verify Individual Product Details API

test('TC_062 - Verify Individual Product Details API', async ({ request }) => {

  const productsResponse = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  const expectedProduct = productsBody._embedded.products[0];

  const productResponse = await request.get(
    expectedProduct._links.self.href
  );

  expect(productResponse.status()).toBe(200);

  const actualProduct = await productResponse.json();

  expect(actualProduct).toMatchObject({
    id: expectedProduct.id,
    name: expectedProduct.name,
    sku: expectedProduct.sku,
    description: expectedProduct.description,
    unitPrice: expectedProduct.unitPrice,
    unitsInStock: expectedProduct.unitsInStock,
    active: expectedProduct.active
  });

  console.log('Verified Product:', actualProduct.name);
});

// TC_063 - Verify Products API Status Code

test('TC_063 - Verify Products API Status Code', async ({ request }) => {

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(response.status()).toBe(200);

  console.log('Status Code:', response.status());

});

// TC_064 - Verify Products API Response Headers

test('TC_064 - Verify Products API Response Headers', async ({ request }) => {

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(response.status()).toBe(200);

  const headers = response.headers();

  expect(headers['content-type']).toContain('application/json');

  console.log('Content-Type:', headers['content-type']);

});

// TC_065 - Verify Products API Response Time

test('TC_065 - Verify Products API Response Time', async ({ request }) => {

  const startTime = Date.now();

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  const endTime = Date.now();

  const responseTime = endTime - startTime;

  expect(response.status()).toBe(200);

  expect(responseTime).toBeLessThan(5000);

  console.log('Response Time:', responseTime, 'ms');

});

// TC_066 - Verify Invalid Products API Endpoint

test('TC_066 - Verify Invalid API Endpoint', async ({ request }) => {

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/invalid-endpoint`
  );

  expect(response.status()).toBe(404);

  console.log('Invalid Endpoint Status:', response.status());

});

// TC_067 - Verify Invalid Product ID

test('TC_067 - Verify Invalid Product ID', async ({ request }) => {

  const productsResponse = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  const products = productsBody._embedded.products;

  const maxProductId = Math.max(
    ...products.map((product: { id: number }) => product.id)
  );

  const invalidProductId = maxProductId + 1;

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products/${invalidProductId}`
  );

  expect(response.status()).toBe(404);

  console.log('Invalid Product ID:', invalidProductId);
  console.log('Status:', response.status());

});

// TC_068 - Verify Product Search by Name

test('TC_068 - Verify Product Search by Name', async ({ request }) => {

  const productsResponse = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  const selectedProduct = productsBody._embedded.products[0];

  const searchResponse = await request.get(
    `${process.env.API_BASE_URL}/api/products/search/findByNameContaining`,
    {
      params: {
        name: selectedProduct.name
      }
    }
  );

  expect(searchResponse.status()).toBe(200);

  const searchBody = await searchResponse.json();

  expect(searchBody._embedded.products.length).toBeGreaterThan(0);

  console.log('Search Term:', selectedProduct.name);
  console.log('Search Results:', searchBody._embedded.products.length);

});

// TC_070 - Verify Products API Pagination

test('TC_070 - Verify Products API Pagination', async ({ request }) => {

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products`,
    {
      params: {
        page: 0,
        size: 5
      }
    }
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.page).toBeDefined();

  expect(responseBody.page.size).toBe(5);

  expect(responseBody.page.number).toBe(0);

  expect(responseBody._embedded.products.length).toBeGreaterThan(0);

  expect(responseBody._embedded.products.length).toBeLessThanOrEqual(5);

  console.log('Page Number:', responseBody.page.number);
  console.log('Page Size:', responseBody.page.size);
  console.log('Total Elements:', responseBody.page.totalElements);

});

// TC_071 - Verify Product Response Structure

test('TC_071 - Verify Product Response Structure', async ({ request }) => {

  const response = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  const product = responseBody._embedded.products[0];

  expect(product).toHaveProperty('id');
  expect(product).toHaveProperty('name');
  expect(product).toHaveProperty('sku');
  expect(product).toHaveProperty('description');
  expect(product).toHaveProperty('unitPrice');
  expect(product).toHaveProperty('imageUrl');
  expect(product).toHaveProperty('active');
  expect(product).toHaveProperty('unitsInStock');
  expect(product).toHaveProperty('dateCreated');

  expect(typeof product.id).toBe('number');
  expect(typeof product.name).toBe('string');
  expect(typeof product.sku).toBe('string');
  expect(typeof product.unitPrice).toBe('number');
  expect(typeof product.active).toBe('boolean');
  expect(typeof product.unitsInStock).toBe('number');

  console.log('Product structure validated.');

});

// TC_072 - Verify Product Data Consistency

test('TC_072 - Verify Product Data Consistency', async ({ request }) => {

  const productsResponse = await request.get(
    `${process.env.API_BASE_URL}/api/products`
  );

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();

  const products = productsBody._embedded.products;

  const expectedProduct = products[products.length - 1];

  const individualResponse = await request.get(
    expectedProduct._links.self.href
  );

  expect(individualResponse.status()).toBe(200);

  const actualProduct = await individualResponse.json();

  expect(actualProduct.id).toBe(expectedProduct.id);
  expect(actualProduct.name).toBe(expectedProduct.name);
  expect(actualProduct.sku).toBe(expectedProduct.sku);
  expect(actualProduct.unitPrice).toBe(expectedProduct.unitPrice);
  expect(actualProduct.description).toBe(expectedProduct.description);
  expect(actualProduct.imageUrl).toBe(expectedProduct.imageUrl);
  expect(actualProduct.active).toBe(expectedProduct.active);
  expect(actualProduct.unitsInStock).toBe(expectedProduct.unitsInStock);

  console.log('Data consistency verified for:', actualProduct.name);

});


});
