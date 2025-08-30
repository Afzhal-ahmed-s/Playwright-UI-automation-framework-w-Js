import {expect, test } from "@playwright/test";

test('Handle hidden drop down', async({page})=>{

    test.slow();

    page.setDefaultNavigationTimeout(60000);

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
        timeout: 60000,
        waitUntil: 'commit'
    });

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('password').fill('admin123');
    await page.getByRole('button', {name: 'Login'}).click();


    await page.getByRole('link', {name: 'PIM'}).click({timeout: 60000});

    await page.getByText('-- Select --').nth(1).click();

    await page.waitForTimeout(4000);

    // Xpath
    // await page.waitForSelector("//div[ @role='listbox' ]// div //span", {state: 'visible'});
    // const options= await page.$$("//div[ @role='listbox' ]// div //span");

    // CSS (prefered over Xpath)
    await page.waitForSelector("div[ role='listbox' ] div span", {state: 'visible'});
    const options= await page.$$("div[ role='listbox' ] div span");

    for(let option of options){

        const jobTitle= await option.textContent();
        console.log(`DEBUG: ${jobTitle}`);

        if(jobTitle.includes("QA Lead")){
            await option.click();
        }

    }

    await expect(options.length).toBe(28);

    await page.waitForTimeout(10000);

})