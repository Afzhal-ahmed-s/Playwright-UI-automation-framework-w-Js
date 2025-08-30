import {expect, test} from '@playwright/test';

test('Handle multi select dropdown', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    await page.selectOption("#colors", ["Red", "Blue", "Green", "White"]);

    const options= await page.locator("#colors option");
    // console.log("Debug: ", options); // This returns a locator
    await expect(options).toHaveCount(7);

    const arrayOfOptions= await page.$$("#colors option");
    await expect(arrayOfOptions.length).toBe(7);

    const content= await page.locator("#colors").textContent();
    await expect(content.includes('Red')).toBeTruthy();
    await expect(content.includes('Violet')).not.toBeTruthy();


    await page.waitForTimeout(5000);

})