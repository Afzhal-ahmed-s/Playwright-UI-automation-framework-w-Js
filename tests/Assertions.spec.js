import {test, expect} from '@playwright/test';

test('Assertion test', async ({page})=>{

    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2F');

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2F');

    await expect(page).toHaveTitle(/nopCommerce demo store. Register/);

    const logoElement= await page.locator("//img[@alt='nopCommerce demo store']");
    await expect(logoElement).toBeVisible();

    const searchStoreBox= await page.locator('#small-searchterms');
    await expect(searchStoreBox).toBeEnabled();

    const maleCheckBox= await page.locator('#gender-male');
    await maleCheckBox.click();
    await expect(maleCheckBox).toBeChecked();

    const newsLetterCheckBox= await page.locator('#Newsletter');
    await expect(newsLetterCheckBox).toBeChecked();

    const registerButton= await page.locator('#register-button');
    await expect(registerButton).toHaveAttribute('type', 'submit');

    await expect(await page.locator('.page-title h1')).toHaveText('Register');

    await expect(await page.locator('.page-title h1')).toContainText('Reg');

    const emailField= await page.locator('#Email');
    await emailField.fill('ironmansr1@gmail.com');
    expect(emailField).toHaveValue('ironmansr1@gmail.com');

    /*
    // This element not available in the website
    // 10) expect(locator).toHaveCount() — List of elements has given length
    const options = await page.locator('select[name="DateOfBirthMonth"] option');
    await expect(options).toHaveCount(13);
    */

    // Negative matchers discussed no demo

})