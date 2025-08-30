import {expect, test} from '@playwright/test';

test('Mouse hover', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const pointme= await page.getByRole('button', {name: /point me/i});

    await pointme.click();

    const mobile= await page.getByRole('link', {name: /mobiles/i});

    await mobile.hover();
    await mobile.click();

    await page.waitForTimeout(2500);


})