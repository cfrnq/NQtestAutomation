// @ts-check
import { expect } from '@playwright/test';
/**
 * Page object for Saucedemo checkout (info and overview).
 */
export class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
  }

  async fillInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async assertStepOneLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html/);
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.postalCodeInput).toBeVisible();
  }

  async assertOverviewLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html/);
    await expect(this.page.getByText('Checkout: Overview')).toBeVisible();
  }

  async assertCompleteLoaded() {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html/);
    await expect(this.page.getByText(/Thank you for your order/i)).toBeVisible();
  }
}
