
import { test, expect } from '@playwright/test';

test('Verify Luv2Shop homepage loads successfully', async ({ page }) => {

  // Navigate to Luv2Shop application
  await page.goto('/');

  // Verify page title
  await expect(page).toHaveTitle(/Luv2Shop/i);

});
