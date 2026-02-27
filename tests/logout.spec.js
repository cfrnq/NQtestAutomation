// @ts-check
import { test, expect } from '@playwright/test';
import { loginAsStandardUser } from './support/saucedemo-helpers.js';

test.describe('Saucedemo - Logout', () => {
  test('user can open menu and logout', async ({ page }) => {
    const { inventoryPage, loginPage } = await loginAsStandardUser(page);
    await inventoryPage.logout();
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });
});
