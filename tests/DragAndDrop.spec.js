import {expect, test} from '@playwright/test';

test('Drag and drop', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const box= await page.locator('[id="draggable"]');
    const target= await page.locator('[id="droppable"]');

    // Approach 1
    // await box.hover();
    // await page.mouse.down();

    // await target.hover();
    // await page.mouse.up();

    // Approach 2
    await box.dragTo(target);

    await expect( await page.getByText('Dropped!') ).toBeVisible();

    await page.waitForTimeout(3000);

})