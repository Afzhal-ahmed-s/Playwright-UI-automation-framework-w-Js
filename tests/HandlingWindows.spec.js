import {test, expect, chromium} from '@playwright/test';

test('Handle page/ windows', async()=> {

    const browser= await chromium.launch();
    const context= await browser.newContext();

    const page1= await context.newPage();
    const page2= await context.newPage();

    const pages= context.pages();
    console.log("Number of pages: ", pages);

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle("OrangeHRM");

    await page2.goto('https://www.orangehrm.com/');
    await expect(page2).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");

})

test.only('Handle multiple page/ windows', async()=> {

    const browser= await chromium.launch();
    const context= await browser.newContext();

    const page1= await context.newPage();

    await page1.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await expect(page1).toHaveTitle("OrangeHRM");

    const pagePromise= context.waitForEvent('page');

    await page1.locator("a[href='http://www.orangehrm.com']").click();

    const newPage= await pagePromise;

    await expect(newPage).toHaveTitle("Human Resources Management Software | HRMS | OrangeHRM");

    const pages= context.pages();
    console.log("Number of pages: ", pages.length);

    await page1.waitForTimeout(3000);
    await newPage.waitForTimeout(3000);


})