import { expect, test } from "@playwright/test";

/*
test('Auto suggest dropdown', async ({ page }) => {
    await page.goto('https://www.redbus.in/');

    // Click on the "From" dropdown
    await page.getByRole('button', { name: 'From' }).click();
    

    await page.waitForTimeout(4000);
});
*/

test('Print all textContent of id=srcDest', async ({ page }) => {
  await page.goto('https://www.redbus.in/');

  // Get all elements with id=srcDest
  const elements = await page.$$('#srcDest');

  console.log(`Found ${elements.length} elements with id="srcDest"`);

  for (let i = 0; i < elements.length; i++) {
    const text = await elements[i].textContent();
    console.log(`Element ${i + 1}:`, text?.trim());
  }
});