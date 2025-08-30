import { expect, test} from "@playwright/test";

test.beforeEach(async()=> {
    console.log('beforeEach');
})

test.afterEach(async()=> {
    console.log('afterEach');
})

test.beforeAll(async()=> {
    console.log('beforeAll');
})

test.afterAll(async()=> {
    console.log('AfterAll');
})

test.describe('Group 1', async()=>{

    test('Test 1', async()=> {
        console.log("This is test 1");
    })

    test('Test 2', async()=> {
        console.log("This is test 2");
    })

})

test.describe('Group 2', async()=>{

    test('Test 3', async()=> {
        console.log("This is test 3");
    })

    test('Test 4', async()=> {
        console.log("This is test 4");
    })

})



