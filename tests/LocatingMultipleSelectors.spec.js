import {test, expect} from '@playwright/test';

test('LocateMultipleTestElements', async ({page})=>{

    await page.goto('https://demoblaze.com/index.html');

    const links = await page.$$('a');

    for(const link of links){
        const linktext = await link.textContent();
        console.log(linktext);
    }

});


test('LocateMultipleTestElementsProductNames', async ({page})=>{
    
    await page.goto('https://demoblaze.com/index.html');

    await page.waitForSelector('//div[@id="tbodyid"]//div//h4/a', {state: 'visible'});

    const productNames = await page.$$('//div[@id="tbodyid"]//div//h4/a');

    for(const productName of productNames){
        console.log( await productName.textContent() );
    }

});