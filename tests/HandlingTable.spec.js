import { expect, test } from "@playwright/test";

test('Handle table', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    
    // Select table rows and columns
    const table= await page.locator('#productTable');

    const columns= await table.locator("thead tr th");

    console.log("Number of columns: ", await columns.count());
    await expect(await columns.count()).toBe(4);

    const rows= await table.locator('tbody tr');
    
    console.log("Number of rows: ", await rows.count());
    await expect(await rows.count()).toBe(5);

    // Selet a single row and check the box

    // Gives us the specific row only not the speciufic checkbox locator
    const matchedRow= rows.filter({
        has: page.locator('td'), // page fixture not row
        hasText: 'Smartwatch'
    })
    /*
     rows.locator() won't work directly in the filter method because
     the filter method expects locators scoped to the entire page, 
     not nested locators scoped to a specific element (like rows).
    */

    await matchedRow.locator('input').check();

    // Selecting multiple rows and its checkboxes
    const matchedRowFromFunction= await selectProducts(rows, page, 'Smartphone');
    await selectProducts(rows, page, 'Laptop');
    await selectProducts(rows, page, 'Tablet');

    await expect(matchedRow.locator('input')).toBeChecked();
    await expect(matchedRowFromFunction.locator('input')).toBeChecked();

    // Print every row and column from a single page (pagination)
    for(let i=0; i< await rows.count(); i++){
        
        const currentRow= rows.nth(i);
        const tds= await currentRow.locator('td'); // multiple tds as locators

        for(let j=0; j<await columns.count()-1; j++){
            console.log(await tds.nth(j).textContent());
        }

    }

    // Print every row and column from a all pages one by one (pagination)    
    const pages= await page.locator("#pagination li a");
    console.log("Number of pages: ", await pages.count());

    for(let p=0; p< await pages.count(); p++){
        if(p>0){
            await pages.nth(p).click();
        }

        // Print every row and column from a single page (pagination)
        for(let i=0; i< await rows.count(); i++){
            
            const currentRow= rows.nth(i);
            const tds= await currentRow.locator('td'); // multiple tds as locators

            for(let j=0; j<await columns.count()-1; j++){
                console.log(await tds.nth(j).textContent());
            }

        }
        await page.waitForTimeout(2500);

    }

    await page.waitForTimeout(3500);

})

async function selectProducts(rows, page, name){

    const matchedRow= rows.filter({
        has: page.locator('td'),
        hasText: name
    })

    await matchedRow.locator('input').check();

    return matchedRow;
}

