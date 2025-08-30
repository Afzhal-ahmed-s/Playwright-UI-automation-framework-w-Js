exports.HomePage = class HomePage {

    constructor(page) {
        this.page = page;
        this.productList = '#tbodyid > div > div > div > h4 > a';
        this.addToCartbtn = '//a[normalize-space()="Add to cart"]';
        this.cart = '#cartur';
        this.homePage= "//li[@class='nav-item active']//a[@class='nav-link']";
    }

    async addProductToCart(productName) {
        await this.page.waitForSelector(this.productList);
        const productList = await this.page.$$(this.productList);
        for (const product of productList) {
            if (productName === await product.textContent()) {
                await product.click();
                break;
            }
        }

        // Dialog box appearing in a sequence because of a trigger
        // Approach 1
        // await this.page.once('dialog', async dialog => {
        //     if (dialog.message().includes('added')) {
        //         await dialog.accept();
        //     }
        // });

        // Approach 2
        // Start waiting for the dialog BEFORE clicking (industry standard)
        const dialogPromise = this.page.waitForEvent('dialog');
        await this.page.locator(this.addToCartbtn).click();

        // Approach 2
        // Handle the dialog (industry standard)
        const dialog = await dialogPromise;
        if (dialog.message().includes('added')) {
            await dialog.accept();
        }

    }

    async gotoCart() {
        await this.page.locator(this.cart).click();
    }

    async gotoHomePage(){
         await this.page.waitForTimeout(2000);
        await this.page.locator(this.homePage).click();
    }
}