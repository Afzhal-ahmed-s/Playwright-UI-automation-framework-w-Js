import {expect, test} from '@playwright/test';

let page;

test.beforeAll(async({browser})=> {
    page = await browser.newPage();

    await page.goto('https://demoblaze.com/index.html');
})

test('Page screenshot', async({})=> {
    await page.screenshot({path: 'tests/Screenshots/'+ Date.now() + 'PageScreenshot.png'});
})

test('Full Page screenshot', async({})=> {
    await page.screenshot({path: 'tests/Screenshots/'+ Date.now() + 'FullPageScreenshot.png', fullPage: true});
})

test.only('Element screenshot', async({})=> {
    await page.waitForSelector('#tbodyid > div > div > a > img');
    await page.locator('#tbodyid > div').first().screenshot({path: 'tests/Screenshots/'+ Date.now() + 'ElementScreenshot.png'});
})
