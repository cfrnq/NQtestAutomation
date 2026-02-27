// @ts-check
import { LoginPage } from '../pages/LoginPage.js';
import { InventoryPage } from '../pages/InventoryPage.js';
import { CartPage } from '../pages/CartPage.js';

export const STANDARD_USER = 'standard_user';
export const PASSWORD = 'secret_sauce';
export const LOCKED_USER = 'locked_out_user';
export const BACKPACK = 'sauce-labs-backpack';
export const BIKE_LIGHT = 'sauce-labs-bike-light';
export const LOGIN_URL = 'https://www.saucedemo.com/';

export async function loginAsStandardUser(page) {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login(STANDARD_USER, PASSWORD);
  await inventoryPage.assertLoaded();

  return { loginPage, inventoryPage };
}

export async function openCartWithBackpack(page) {
  const { inventoryPage } = await loginAsStandardUser(page);
  const cartPage = new CartPage(page);

  await inventoryPage.addProduct(BACKPACK);
  await inventoryPage.openCart();
  await cartPage.assertLoaded();

  return { inventoryPage, cartPage };
}
