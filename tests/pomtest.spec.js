import {expect, test} from '@playwright/test';

test('test', async({page})=> {

    //////// Without POM /////////

    await page.goto('https://demoblaze.com/');

    // Login
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Afzhal");
    await page.locator("#loginpassword").fill("pwd123");

    const loginbtn= await page.getByRole('button', {name: "Log in"});

    await loginbtn.click();

})