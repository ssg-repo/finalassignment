import { test } from '@playwright/test';
import { items } from '../testData/cartItems.json';
import { itemsdel } from '../testData/deleteItems.json';
import { LoginPage } from '../steps/loginPage';
import { LandingPage } from '../steps/landing';
import { ProductDetailsPage } from '../steps/productDetails';
import { CartPage } from '../steps/cart';
import { CheckoutPage } from '../steps/checkout';
import { PaymentDetailsPage } from '../steps/paymentDetails';
import { OrderConfirmationPage } from '../steps/orderConfirmation';

test.describe('page object model tests', () => {
  test.setTimeout(180000);

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.openLogin();
    await loginPage.login('tester.cts@gmail.com', 'password1$');
  });

  for (const cartItem of items) {
    test(`add to cart ${cartItem.item}`, async ({ page }) => {
      const landingPage = new LandingPage(page);
      const productDetailsPage = new ProductDetailsPage(page);

      await landingPage.openProductByName(cartItem.item);
      await productDetailsPage.verifyProductName(cartItem.item);
      await productDetailsPage.addToCart();
      await productDetailsPage.continueShopping();
      await landingPage.goToHome();
    });
  }

  for (const deleteItem of itemsdel) {
    test(`delete from cart ${deleteItem.item}`, async ({ page }) => {
      const landingPage = new LandingPage(page);
      const cartPage = new CartPage(page);

      await landingPage.openCart();
      await cartPage.deleteItem(deleteItem.item);
      await landingPage.goToHome();
    });
  }

  test('place order', async ({ page }) => {
    const landingPage = new LandingPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const paymentDetailsPage = new PaymentDetailsPage(page);
    const orderConfirmationPage = new OrderConfirmationPage(page);

    await landingPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.placeOrder();
    await paymentDetailsPage.fillPaymentDetails('tester user361', '4111111111111111', '123', '12', '2026');
    await paymentDetailsPage.payAndConfirm();
    await orderConfirmationPage.verifyOrderPlaced();
    await orderConfirmationPage.continue();
  });
});
