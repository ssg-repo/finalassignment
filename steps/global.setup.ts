import test, { test as setup, expect } from '@playwright/test';
import {STORAGE_STATE} from '../playwright.config';

setup('test', async ({ page }) => {
  await page.goto('https://automationexercise.com/');
  await page.waitForTimeout(2000);
  await page.getByRole('link', { name: ' Signup / Login' }).click();
  await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
  await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('tester.cts@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('password1$');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForTimeout(2000);
  await expect(page.getByRole('link', { name: ' Logout' })).toBeVisible();
  await page.context().storageState({ path: STORAGE_STATE });
});