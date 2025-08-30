import {test, expect} from '@playwright/test';

// Dialog window handler
test('Alert with OK', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    })

    await page.getByRole('button', {name: 'Simple Alert'}).click();
})

// Confirmation dialog window handler with OK and cancel -> accept path
test('Confirmation dialog window handler with OK and cancel, positive path', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept();
        // await dialog.dismiss();
    })

    await page.getByRole('button', {name: 'Confirmation Alert'}).click();
    await expect( await page.locator('#demo') ).toHaveText('You pressed OK!');

    await page.waitForTimeout(4000);
})

// Confirmation dialog window handler with OK and cancel -> dismiss path
test.skip('Confirmation dialog window handler with OK and cancel, negative path', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        // await dialog.accept();
        await dialog.dismiss();
    })

    await page.getByRole('button', {name: 'Confirmation Alert'}).click();
    await expect( await page.locator('#demo') ).toHaveText('You pressed Cancel!');

    await page.waitForTimeout(4000);
})

// Prompt handler
test('Prompt dialog', async({page})=>{

    let message= 'Afzhal Ahmed S';

    await page.goto('https://testautomationpractice.blogspot.com/');

    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await dialog.accept(`${message}`);
    })

    await page.getByRole('button', {name: 'Prompt Alert'}).click();
    await expect( await page.locator('#demo') ).toHaveText(`Hello ${message}! How are you today?`);

    await page.waitForTimeout(4000);
})