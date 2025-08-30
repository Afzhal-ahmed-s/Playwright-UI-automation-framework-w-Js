import {expect, test} from '@playwright/test';

// test.only('test1', async({page})=> {
//     console.log("This is test1");
// })

test.skip('test2', async({page})=> {
    console.log("This is test2");
})

test('test3', async({page, browserName})=> {
    console.log("This is test3");
    if(browserName === 'chromium'){
        test.skip();
    }
    console.log("Test 2 statement 2")
})

// Fixme
test('test4', async({page})=> {
    test.fixme();
    console.log("This is test4");
})

// // Fail
// test('test5', async({page})=> {
//     test.fail();
//     console.log("This is test5");
//     expect(1).toBe(1);
// })


test('test6', async({page, browserName})=> {
    console.log("This is test6");

    if(browserName === 'firefox'){
        test.fail();
    }

    expect(1).toBe(1);
})

test('test7', async({page})=> {
    
    // test.slow() 

    test.setTimeout(120000);
    await page.goto('https://testautomationpractice.blogspot.com/');

})

