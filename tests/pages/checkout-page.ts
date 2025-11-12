import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly billingContinueButton: Locator;
  readonly shippingContinueButton: Locator;
  readonly shippingMethodContinueButton: Locator;
  readonly paymentMethodContinueButton: Locator;
  readonly paymentInfoContinueButton: Locator;
  readonly confirmOrderButton: Locator;
  readonly orderSuccessMessage: Locator;
  readonly orderDetailsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.billingContinueButton = page.locator('#billing-buttons-container input[value="Continue"]');
    this.shippingContinueButton = page.locator('#shipping-buttons-container input[value="Continue"]');
    this.shippingMethodContinueButton = page.locator('#shipping-method-buttons-container input[value="Continue"]');
    this.paymentMethodContinueButton = page.locator('#payment-method-buttons-container input[value="Continue"]');
    this.paymentInfoContinueButton = page.locator('#payment-info-buttons-container input[value="Continue"]');
    this.confirmOrderButton = page.locator('#confirm-order-buttons-container input[value="Confirm"]');
    this.orderSuccessMessage = page.locator('.order-completed .title');
    this.orderDetailsLink = page.locator('a[href*="/orderdetails/"]');
  }

  async completeCheckout() {
    await this.billingContinueButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.shippingContinueButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.shippingMethodContinueButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.paymentMethodContinueButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.paymentInfoContinueButton.click();
    await this.page.waitForLoadState('networkidle');
    await this.confirmOrderButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getSuccessMessage(): Promise<string> {
    await this.orderSuccessMessage.waitFor({ state: 'visible', timeout: 10000 });
    return await this.orderSuccessMessage.textContent() || '';
  }

  async isOrderSuccessful(): Promise<boolean> {
    try {
      await this.orderSuccessMessage.waitFor({ state: 'visible', timeout: 10000 });
      const message = await this.getSuccessMessage();
      return message.includes('Your order has been successfully processed!') 
    } catch {
      return false;
    }
  }
}
