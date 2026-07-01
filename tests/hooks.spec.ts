import { test, expect, Page } from '@playwright/test';

let page: Page;

test.describe('Hooks Example', () => {
test.beforeAll(async ({ browser }) => {
page = await browser.newPage();
await page.goto('https://www.google.com');
});

test.beforeEach(async () => {
console.log('Before each test');
});

test('Test 1', async () => {
//await expect(page).toHaveURL('https://www.google.com/');
});

test('Test 2', async () => {
await expect(page.locator('[name="q"]')).toBeVisible();
});

test.afterEach(async () => {
console.log('After each test');
});

test.afterAll(async () => {
await page.close();
});
});
