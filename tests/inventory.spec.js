// @ts-check
import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage.js';
import {
  loginAsStandardUser,
  BACKPACK,
  BIKE_LIGHT,
} from './support/saucedemo-helpers.js';

test.describe('Saucedemo - Homepage (Inventory)', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('inventory page shows products and header', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.assertLoaded();
  });

  test('inventory lists multiple products with Add to cart', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await expect(inventoryPage.getAddToCartButton(BACKPACK)).toBeVisible();
    await expect(inventoryPage.getAddToCartButton(BIKE_LIGHT)).toBeVisible();
  });
});
