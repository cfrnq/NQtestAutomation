// @ts-check
import { expect } from '@playwright/test';
/**
 * Page object for Saucedemo login page.
 */
export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto(url = 'https://www.saucedemo.com/') {
    await this.page.goto(url);
  }

  /**
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async loginExpectingFailure(username, password) {
    await this.login(username, password);
    await expect(this.errorMessage).toBeVisible();
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/saucedemo\.com\/?$/);
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.submitButton).toBeVisible();
  }
}
