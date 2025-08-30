import {expect, test} from "@playwright/test";

test('Handle checkboxes', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // await page.locator("//input[@id='sunday' and @type='checkbox']").check();
    await page.check("//input[@id='sunday' and @type='checkbox']");
    await expect( await page.locator("//input[@id='sunday' and @type='checkbox']") ).toBeChecked();
    await expect( await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked() ).toBeTruthy();

    await expect( await page.locator("//input[@id='monday' and @type='checkbox']").isChecked() ).toBeFalsy();

    const checkboxes=[
        "//input[@id='monday' and @type='checkbox']",
        "//input[@id='tuesday' and @type='checkbox']",
        "//input[@id='wednesday' and @type='checkbox']"
    ]
    
    for(var path of checkboxes){
        await page.check(path);
        await expect( await page.locator(path).isChecked() ).toBeTruthy();
    }

    await page.waitForTimeout(5000);


    for(var path of checkboxes){

        if( await page.locator(path).isChecked() ){
            await page.uncheck(path);
            await page.waitForTimeout(2000);
            await expect( await page.locator(path).isChecked() ).toBeFalsy();
        }
    }



})