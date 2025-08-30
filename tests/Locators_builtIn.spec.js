import {test, expect} from '@playwright/test';

test('Built-in-locators', async ({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    await page.waitForSelector('img[alt="company-branding"]', {state: 'visible'});
    const logo = await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole('button', { type: 'submit'}).click();
        
    // Wait for the profile name element to appear
    await page.waitForSelector("//p[@class='oxd-userdropdown-name']", { state: 'visible' });
    
    // Locate the profile name element
    const profileNameElement = await page.locator("//p[@class='oxd-userdropdown-name']");
    
    // Extract the dynamic text
    const profileNameText = await profileNameElement.textContent();
    
    // Log the dynamic text for debugging
    console.log(`Profile Name: ${profileNameText}`);
    
    // Assert that the profile name element is visible
    await expect(profileNameElement).toBeVisible();
    
    // Optionally, validate the format or presence of the text
    expect(profileNameText).not.toBeNull();
    expect(profileNameText).toMatch(/manda/); // Example: Check if it contains "manda"// await page.waitForSelector("p[contains(text(), 'manda ZOWykYxmQH')]"), {state: 'visible'};

    await page.close();

})