import {expect, test} from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { CartPage

 } from './pages/CartPage';

test('test', async({page})=> {

    const userName= "Afzhal";
    const password= "pwd123";

    // Login page
    const loginPage= new LoginPage(page);
    await loginPage.gotoLoginPage();
    await loginPage.login(userName, password);
    await page.waitForTimeout(3000);

    // Home page
    const home = new HomePage(page);
    await home.addProductToCart("Nexus 6");
    // await home.addProductToCart("Nexus 6");
    await home.gotoHomePage();
    await home.addProductToCart("Iphone 6 32gb");
    await home.gotoHomePage();
    await home.addProductToCart("Samsung galaxy s6");

    await page.waitForTimeout(3000);

    // Cart
    await home.gotoCart();
    const cart = new CartPage(page);
    await page.waitForTimeout(3000);
    let status = await cart.checkProductInCart('Nexus 6');
    expect(status).toBe(true);
    status = await cart.checkProductInCart('Iphone 6 32gb');
    expect(status).toBe(true);
    status = await cart.checkProductInCart('Samsung galaxy s6');
    expect(status).toBe(true);

})