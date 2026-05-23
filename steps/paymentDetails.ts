import { Locator, Page } from '@playwright/test';

export class PaymentDetailsPage {
  readonly page: Page;
  readonly nameOnCard: Locator;
  readonly cardNumber: Locator;
  readonly cvcInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly payConfirmButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameOnCard = page.locator('input[name="name_on_card"]');
    this.cardNumber = page.locator('input[name="card_number"]');
    this.cvcInput = page.getByRole('textbox', { name: 'ex.' });
    this.monthInput = page.getByRole('textbox', { name: 'MM' });
    this.yearInput = page.getByRole('textbox', { name: 'YYYY' });
    this.payConfirmButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
  }

  async fillPaymentDetails(name: string, cardNumber: string, cvc: string, month: string, year: string) {
    await this.nameOnCard.click();
    await this.nameOnCard.fill(name);
    await this.cardNumber.click();
    await this.cardNumber.fill(cardNumber);
    await this.cvcInput.click();
    await this.cvcInput.fill(cvc);
    await this.monthInput.click();
    await this.monthInput.fill(month);
    await this.monthInput.press('Tab');
    await this.yearInput.fill(year);
  }

  async payAndConfirm() {
    await this.payConfirmButton.click();
  }
}
