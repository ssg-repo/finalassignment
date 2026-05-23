import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.getByRole('link', { name: 'Cart' });
  }

  async deleteItem(item: string) {
    const table = this.page.getByRole('table');
    const row = table.getByRole('row').filter({ hasText: item });
    await row.locator('td').nth(5).locator('a').click();
  }

  async proceedToCheckout() {
    await this.page.getByText('Proceed To Checkout').click();
  }
}
