// @ts-check
import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage.js';
import { CartPage } from './pages/CartPage.js';
import {
  loginAsStandardUser,
  BACKPACK,
  BIKE_LIGHT,
} from './support/saucedemo-helpers.js';

test.describe('Saucedemo - Add to Cart', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('adding one item updates cart badge', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct(BACKPACK);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('adding multiple items updates cart count', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct(BACKPACK);
    await inventoryPage.addProduct(BIKE_LIGHT);
    await expect(inventoryPage.cartBadge).toHaveText('2');
  });

  test('add to cart becomes remove and cart count decreases on remove', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addProduct(BACKPACK);
    await expect(inventoryPage.getRemoveButton(BACKPACK)).toBeVisible();
    await expect(inventoryPage.cartBadge).toHaveText('1');
    await inventoryPage.removeProduct(BACKPACK);
    await expect(inventoryPage.cartBadge).toBeHidden();
    await expect(inventoryPage.getAddToCartButton(BACKPACK)).toBeVisible();
  });
});

test.describe('Saucedemo - Cart Page', () => {
  test.beforeEach(async ({ page }) => {
    const { inventoryPage } = await loginAsStandardUser(page);
    await inventoryPage.addProduct(BACKPACK);
  });

  test('cart shows added item and checkout', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await inventoryPage.openCart();
    await cartPage.assertLoaded();
    await cartPage.assertProductInCart('Sauce Labs Backpack');
    await expect(cartPage.checkoutButton).toBeVisible();
  });

  test('continue shopping returns to inventory', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    await inventoryPage.openCart();
    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html/);
    await inventoryPage.assertLoaded();
  });
});
