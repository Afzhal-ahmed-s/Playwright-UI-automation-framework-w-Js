import {test, expect} from '@playwright/test';

test('Soft assertions', async({page})=>{

    await page.goto('https://demoblaze.com/index.html'); 

    /*
    // Hard assertions
    await expect(page).toHaveURL('https://demoblaze.com/index.html');
    await expect(page).toHaveTitle('STORE');
    await expect(await page.locator("//a[@id='nava']")).toBeVisible();
    */

    // Soft assertions
    await expect.soft(page).toHaveURL('https://demoblaze.com/index.html');
    await expect.soft(page).toHaveTitle('STORE');
    await expect(await page.locator("//a[@id='nava']")).toBeVisible();

})