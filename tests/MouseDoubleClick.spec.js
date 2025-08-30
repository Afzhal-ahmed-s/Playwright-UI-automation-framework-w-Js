import {expect, test} from '@playwright/test';

test('Mouse double click', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const btn= await page.getByRole('button', {name: /Copy Text/i});
    await btn.dblclick();

    const field2= await page.locator('[id="field2"]');
    await expect( await field2.inputValue() ).toEqual("Hello World!");

    await page.waitForTimeout(3000);
})