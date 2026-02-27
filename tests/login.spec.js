// @ts-check
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import {
  STANDARD_USER,
  LOGIN_URL,
  LOCKED_USER,
  PASSWORD,
} from './support/saucedemo-helpers.js';

test.describe('Saucedemo - Login', () => {
  test('login page loads and shows Swag Labs', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(LOGIN_URL);
    await loginPage.assertLoaded();
    await expect(page.getByText('Swag Labs')).toBeVisible();
  });

  test('successful login redirects to inventory (homepage)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(LOGIN_URL);
    await loginPage.login(STANDARD_USER, PASSWORD);
    await expect(page).toHaveURL(/\/inventory\.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });

  test('shows error on invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(LOGIN_URL);
    await loginPage.loginExpectingFailure('invalid_user', 'wrong_password');
    await expect(loginPage.errorMessage).toContainText(
      /Username and password do not match|do not match any user/
    );
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('locked out user sees error and cannot proceed', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(LOGIN_URL);
    await loginPage.loginExpectingFailure(LOCKED_USER, PASSWORD);
    await expect(loginPage.errorMessage).toContainText(/locked out/i);
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('empty credentials show validation or error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto(LOGIN_URL);
    await loginPage.submitButton.click();
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).toHaveURL(LOGIN_URL);
  });
});
