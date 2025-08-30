const {test, expect} = require('@playwright/test');

test('Home page title', async ({page})=>{

    await page.goto('https://demoblaze.com/index.html');

    let title = await page.title();
    let url = await page.url();

    await expect(page).toHaveTitle(/STORE/);
    await expect(page).toHaveURL('https://demoblaze.com/index.html');

    await page.close();
})