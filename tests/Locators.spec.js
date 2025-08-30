// const {test, expect} = require('@playwright/test')
import {test, expect} from '@playwright/test'

test('Locators', async({page})=>{
    await page.goto('https://demoblaze.com/index.html');

    // Used selectors hub for getting css locators/ elements
    // await page.locator('id=login2').click();
    await page.click('id=login2');

    // await page.locator('#loginusername').fill('Afzhal');
    // await page.fill('#loginusername', 'Azfhal');
    await page.type('#loginusername', 'Afzhal');

    // await page.fill("input[id='loginpassword']", 'pwd123'); // signup -> login
    await page.type("input[id='loginpassword']", 'pwd123');

    await page.click("//button[normalize-space()='Log in']");

    // Verify logout link presence
    await page.waitForSelector("//a[@id='logout2']", { state: 'visible' });
    const logOutLink = await page.locator("//a[@id='logout2']");
    await expect(logOutLink).toBeVisible();

    console.log("Logout button visible");

    await page.close();
     
})
