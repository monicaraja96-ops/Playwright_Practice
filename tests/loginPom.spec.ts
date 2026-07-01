import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';

test.describe('Login functionality', () => {

    test('user can sign in successfully', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    console.log('Login page opened');
    await login.login('alice@example.com', 'SuperSecret!');
    console.log('Login attempt made');
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
    });

    test('shows an error for invalid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('alice@example.com', 'wrong-password');
    await expect(page.getByRole('alert')).toHaveText('Invalid username or password');
});
});