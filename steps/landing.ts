import { expect, Locator, Page } from '@playwright/test';

export class LandingPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly homeLink: Locator;
  readonly closeAdButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.getByRole('link', { name: 'Cart' });
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.closeAdButton = page.getByRole('button', { name: 'Close ad' });
  }

  async closeAdIfPresent() {
    if (await this.closeAdButton.count() > 0) {
      await this.closeAdButton.first().click();
    }
  }

  async openProductByName(item: string) {
    await this.closeAdIfPresent();
    await this.page.waitForTimeout(3000);
    const titleLocator = this.page.locator(`xpath=(//p[contains(text(),"${item}")])[1]`);
    await expect(titleLocator).toBeVisible();
    await this.page.locator(`xpath=(//p[contains(text(),"${item}")])[1]//ancestor::div[@class="product-image-wrapper"]//div[@class="choose"]`).first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async goToHome() {
    await this.homeLink.first().click();
  }
}
