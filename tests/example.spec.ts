import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
   await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
  await page.getByText('Get started').click();

 
 });

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible({ timeout: 50000 });
  await page.getByRole('link', { name: 'Get started' }).click({ timeout: 5000 });

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  await expect.soft(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
