// @ts-check
import { expect } from '@playwright/test';
/**
 * Page object for Saucedemo inventory (homepage after login).
 */
export class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.title = page.getByText('Products');
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.openMenuButton = page.getByRole('button', { name: 'Open Menu' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  /** Get "Add to cart" button by product name (e.g. "sauce-labs-backpack"). */
  getAddToCartButton(productId) {
    return this.page.locator(`#add-to-cart-${productId}`);
  }

  /** Get "Remove" button by product name. */
  getRemoveButton(productId) {
    return this.page.locator(`#remove-${productId}`);
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  async assertLoaded() {
    await expect(this.page).toHaveURL(/\/inventory\.html/);
    await expect(this.title).toBeVisible();
    await expect(this.openMenuButton).toBeVisible();
    await expect(this.cartLink).toBeVisible();
  }

  async addProduct(productId) {
    await this.getAddToCartButton(productId).click();
  }

  async removeProduct(productId) {
    await this.getRemoveButton(productId).click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async logout() {
    await this.openMenuButton.click();
    await this.logoutLink.click();
  }
}
