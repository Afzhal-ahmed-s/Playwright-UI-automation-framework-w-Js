import {expect, test } from "@playwright/test";

test('Home page test', async({page})=>{

    await page.goto('https://demoblaze.com/');

    // Login
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Afzhal");
    await page.locator("#loginpassword").fill("pwd123");

    const loginbtn= await page.getByRole('button', {name: "Log in"});

    await loginbtn.click();

    // Home page test

    const cards= await page.$$("div[class='card h-100']");
    await expect(cards.length).toBe(9); 

    // Logout
    await page.locator('#logout2').click();

    await page.waitForTimeout(3000);
})

test('Add product to cart test', async({page})=>{

    await page.goto('https://demoblaze.com/');

    // Login
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Afzhal");
    await page.locator("#loginpassword").fill("pwd123");

    const loginbtn= await page.getByRole('button', {name: "Log in"});

    await loginbtn.click();

    // Add to cart 
    await page.getByRole('link', {name: 'Nexus 6'}).click();
    await page.getByRole('link', {name: /Add to cart/i}).click();

    page.on('dialog', async dialog =>{
        await expect(dialog.message).toContain('Product added.');
        await dialog.accept();
    })

    // Logout
    await page.locator('#logout2').click();

    await page.waitForTimeout(3000);
})