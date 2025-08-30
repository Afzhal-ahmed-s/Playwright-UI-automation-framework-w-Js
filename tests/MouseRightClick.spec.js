import {expect, test} from '@playwright/test';

test('Mouse right click', async({page})=> {

    await page.goto('http://swisnl.github.io/jQuery-contextMenu/demo.html');

    const rcbutton= await page.locator('[class="context-menu-one btn btn-neutral"]');

    rcbutton.click({button: 'right'});

    await page.waitForTimeout(2000);

    await page.locator("li[class='context-menu-item context-menu-icon context-menu-icon-edit'] span").click();

    await page.waitForTimeout(3000);

})