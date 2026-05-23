import { expect, Locator, Page } from '@playwright/test';

export class ProductDetailsPage {
  readonly page: Page;
  readonly addToCartButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  async verifyProductName(item: string) {
    await expect(this.page.locator(`xpath=//div/h2[contains(text(),"${item}")]`)).toBeVisible();
  }

  async addToCart() {
    await this.addToCartButton.click();
    await this.page.waitForTimeout(2000);
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
    await this.page.waitForTimeout(2000);
  }
}
