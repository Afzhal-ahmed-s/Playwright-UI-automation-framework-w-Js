import {expect, test} from "@playwright/test";

test('Handle dropdwon', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    // 5 ways to select a dropdown option
    // await page.locator('#country').selectOption({label: 'India'});
    // await page.locator('#country').selectOption('India');
    // await page.locator('#country').selectOption({value: 'uk'});
    // await page.locator('#country').selectOption({index: 1});
    await page.selectOption('#country', 'India');

    // Assertions
    // Check number of dropdown options approach 1
    const numberOfOptions= await page.locator('#country option') // CSS path
    await expect(numberOfOptions).toHaveCount(10);

    // Check number of dropdown options approach 2
    const options= await page.$$('#country option');
    // console.log("Number of options: ", options.length);
    await expect(options.length).toBe(10);

    // Check presence of value in dropdown- approach 1
    const content= await page.locator('#country').textContent();
    // console.log("Check content string: ", content);
    await expect(content.includes('India')).toBeTruthy();

    // Check presence of value in dropdown- approach 2
    // More useful, especially for bootstrap 
    let flag= false;

    for(var option of options){
        let countryName= await option.textContent();
        if(countryName.includes('France')){
            flag= true;
            break;
        }
    }

    await expect(flag).toBeTruthy();

    // Select an option from dropdown using looping
    for(var option of options){
        let countryName= await option.textContent();

        if(countryName.includes('France')){
            // console.log("Debug1:", countryName);
            // console.log("Debug2:", countryName.trim());
            // We need to give the exact option name
            await page.selectOption('#country', countryName.trim());
            break;
        }
    }

    await page.waitForTimeout(5000);

})