// @ts-check
import { test } from '@playwright/test';
import { CheckoutPage } from './pages/CheckoutPage.js';
import { openCartWithBackpack } from './support/saucedemo-helpers.js';

test.describe('Saucedemo - Checkout flow', () => {
  test.beforeEach(async ({ page }) => {
    const { cartPage } = await openCartWithBackpack(page);
    await cartPage.checkout();
  });

  test('checkout step one shows form and continue goes to overview', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.assertStepOneLoaded();
    await checkoutPage.fillInfo('Jane', 'Doe', '12345');
    await checkoutPage.assertOverviewLoaded();
  });

  test('full checkout completes with thank you message', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.assertStepOneLoaded();
    await checkoutPage.fillInfo('Jane', 'Doe', '12345');
    await checkoutPage.assertOverviewLoaded();
    await checkoutPage.finish();
    await checkoutPage.assertCompleteLoaded();
  });
});
