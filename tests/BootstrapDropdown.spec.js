/*
NOTES:
Use selectOption → when the element is a true HTML <select>.
Use click → when the dropdown is custom-built (like Bootstrap, React, Angular, etc.).
*/

import {expect, test} from "@playwright/test";

const URL= "https://preview.colorlib.com/theme/bootstrap/multiselect-18/?_gl=1*3l6hl5*_ga*MTIyMjA5NjAyMS4xNzU1MzQ5MTky*_ga_SEKJ4E9T4H*czE3NTUzNTk1MDYkbzIkZzEkdDE3NTUzNTk1MDgkajU4JGwwJGgwJGQySnAwRXZ6eVlFMUlGM2prX3NsT3BSZzc0djY5dFk2STVB";

test('Handle bootstrap dropdown', async({page})=>{

    await page.goto(URL);

    await page.locator(".filter-option-inner-inner").click();

    const options= await page.$$('ul li a[role="option"]');
    await expect(options.length).toBe(50);
    // console.log("Number of options- ", options.length);

    for(var option of options){
        let content= await option.textContent();
        // console.log("Debug: ", content);
        // if(content.includes('Alaska') || content.includes('Idaho')){
        //     await option.click();   // Use click → when the dropdown is custom-built (like Bootstrap, React, Angular, etc.).
        // }

        // Select options
        const targetStatestoselect= ['Alaska', 'Idaho', 'California','Iowa'];
        if( targetStatestoselect.some(state => content.includes(state)) ){
             await option.click();   // Use click → when the dropdown is custom-built (like Bootstrap, React, Angular, etc.).
        }

        // Deselect options 
        const targetStatesTodeselct= ['Idaho', 'California'];
        if(targetStatesTodeselct.some(state => content.includes(state))){
            await option.click();
        }
    }


    await page.waitForTimeout(4000);

})