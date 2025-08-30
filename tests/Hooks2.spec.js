/*
NOTE:
In playwright.config.js file modified-
  1. fullyParallel: false, (true previously)
  2. workers: process.env.CI ? 1 : undefined, (was same previously)
*/

import {expect, test } from "@playwright/test";

let page;

test.beforeEach(async({browser})=>{

    page= await browser.newPage();

    await page.goto('https://demoblaze.com/');

    // Login
    await page.locator('#login2').click();

    await page.locator('#loginusername').fill("Afzhal");
    await page.locator("#loginpassword").fill("pwd123");

    const loginbtn= await page.getByRole('button', {name: "Log in"});

    await loginbtn.click();

    // ✅ Wait until logout is confirmed
    await expect(page.locator("#logout2")).toBeVisible();

    // Wait until the selector appears in the DOM
    // await page.waitForSelector("div[class='card h-100']");
})

test.afterEach(async()=>{

    await page.locator('#logout2').click();
})

test('Home page test', async()=>{

    await page.goto('https://demoblaze.com/');

    // Login

    // Home page test
    await page.waitForSelector("div[class='card h-100']"); // Will fail if this not present
    const cards= await page.$$("div[class='card h-100']");

    await expect(cards.length).toBe(9); 

    await page.waitForTimeout(3000);

    // Logout
})

test('Add product to cart test', async()=>{

    await page.goto('https://demoblaze.com/');

    // Login

    // Add to cart 
    await page.getByRole('link', {name: 'Nexus 6'}).click();
    await page.getByRole('link', {name: /Add to cart/i}).click();

    page.on('dialog', async dialog =>{
        await expect(dialog.message()).toContain('Product added.');
        await dialog.accept();
    })

    await page.waitForTimeout(3000);

    // Logout
})