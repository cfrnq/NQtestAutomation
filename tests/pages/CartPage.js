// @ts-check
import { expect } from '@playwright/test';
/**
 * Page object for Saucedemo cart page.
 */
export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Your Cart');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('#continue-shopping');
    this.cartItems = page.locator('.cart_item');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  async checkout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/cart\.html/);
    await expect(this.title).toBeVisible();
  }

  async assertProductInCart(productName) {
    await expect(this.page.getByText(productName)).toBeVisible();
  }
}
