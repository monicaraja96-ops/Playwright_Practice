// pages/LoginPage.ts
import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  // Prefer semantic locators (role/label) for stability
 private username = this.page.getByPlaceholder('Username');
 private password = this.page.getByPlaceholder('Password');
 private signIn = this.page.getByRole('button', { name: 'login-button' });
 
 constructor(page: Page) {
 super(page);
 }

 async open() {
 await this.page.goto('https://example.com/login');
 }

 async login(user: string, pass: string) {
 await this.username.fill(user);
 await this.password.fill(pass);
 await this.signIn.click();
 }
}