// Using "screenshot: 'on'" in playwright.config.js

import {expect, test} from '@playwright/test';

let page;

test('Test screenshot', async({page})=> {

    await page.goto('https://demoblaze.com/');

    // Login
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Afzhal");
    await page.locator("#loginpassword").fill("pwd123");

    const loginbtn= await page.getByRole('button', {name: "Log in"});

    await loginbtn.click();

    // ✅ Wait until logout is confirmed
    await expect(page.locator("#logout2")).toBeVisible();

})
