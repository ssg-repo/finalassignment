import { expect, Locator, Page } from '@playwright/test';

export class OrderConfirmationPage {
  readonly page: Page;
  readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueButton = page.getByRole('link', { name: 'Continue' });
  }

  async verifyOrderPlaced() {
    await expect(this.page.getByText('Order Placed!')).toBeVisible();
  }

  async continue() {
    await this.continueButton.click();
  }
}
