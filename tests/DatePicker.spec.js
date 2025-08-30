import { expect, test } from "@playwright/test";

test.skip('Handle a simple date picker', async({page})=> {

   await page.goto('https://testautomationpractice.blogspot.com/');
    
   await page.locator('#datepicker').fill("10/24/2025");

   const dateValue= await page.locator("#datepicker").inputValue();
   // console.log("Debug", await dateValue.inputValue()); // innerText() and textContent() didn't work

   await expect(dateValue).toBe("10/24/2025");

   await page.waitForTimeout(2000);

})

test('Handle complex date picker', async({page}) =>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const year= "2026";
    const month= "September";
    const date= "20";

    await page.locator('#datepicker').click();
    const next= await page.locator('[class="ui-icon ui-icon-circle-triangle-e"]');
    const previous= await page.locator('[class="ui-icon ui-icon-circle-triangle-w"]');


    while(true){

        let currentYear= await page.locator('[class="ui-datepicker-year"]').textContent();
        let currentMonth= await page.locator('[class="ui-datepicker-month"]').textContent();

        if(currentYear === year && currentMonth === month){
            expect(currentYear).toEqual(year);
            expect(currentMonth).toEqual(month);

            break;
        }

        await next.click();
        /*
        if(Number(currentYear) < Number(year)){
            await next.click();
        }
        else if(Number(currentYear) > Number(year)){
            await previous.click();
        }
        */

    }

    // Select date
    // await page.locator(`//a[@class="ui-state-default"][text()=${date}]`).click();

    const dates= await page.$$('//a[@class="ui-state-default"]');

    for( let e of dates){
        let dt= await e.innerText();

        if(dt === date){
            await e.click();
        }
    }

    const dateValue= await page.locator("#datepicker").inputValue();
    // console.log("Debug", await dateValue.inputValue()); // innerText() and textContent() didn't work

    await expect(dateValue).toBe("09/20/2026");

    await page.waitForTimeout(3000);

})