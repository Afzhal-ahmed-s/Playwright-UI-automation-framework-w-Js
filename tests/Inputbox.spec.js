import {test, expect} from '@playwright/test';

test('Handle inputbox', async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    await expect(await page.locator("//input[@id='name']")).toBeVisible();
    await expect(await page.locator("//input[@id='name']")).toBeEmpty();
    await expect(await page.locator("//input[@id='name']")).toBeEditable();
    await expect(await page.locator("//input[@id='name']")).toBeEnabled();
    
    // await page.locator("//input[@id='name']").fill("Afzhal");
    await page.fill("//input[@id='name']", "Afzhal");

    await page.waitForTimeout(5000);


})