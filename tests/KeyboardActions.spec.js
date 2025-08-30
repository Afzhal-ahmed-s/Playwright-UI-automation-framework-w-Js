import {expect, test} from '@playwright/test';

test('Keyboard actions', async({page})=>{

    // await page.goto('https://gotranscript.com/text-compare');
    await page.goto('https://testautomationpractice.blogspot.com/');

    const input1= await page.locator('[id="input1"]');
    const input2= await page.locator('[id="input2"]');

    let text= 'Afzhal Ahmed baby!';

    // Click input1
    await input1.click();
    // Type
    await input1.type(text);
    // Ctrl + A
    await page.keyboard.press('Control+A');
    // Ctrl + C
    await page.keyboard.press('Control+C');
    // Tab
    await page.keyboard.down('Tab');
    // Tab
    await page.keyboard.down('Tab');
    // Click input2
    await input2.click();
    // Ctrl + V
    await page.keyboard.press('Control+V');

    await expect( await input2.inputValue() ).toEqual(text);

    await page.waitForTimeout(4500);

})