import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('Afzhal');
  await page.locator('#loginpassword').fill('pwd123');
  await page.getByRole('button', { name: 'Log in' }).click();
});