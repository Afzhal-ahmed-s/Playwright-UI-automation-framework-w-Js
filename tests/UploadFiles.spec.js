import {expect, test} from "@playwright/test";

import * as fs from "fs";
import * as path from "path";

test('Upload single file', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const singleFileUploadProvision= await page.locator('[id="singleFileInput"]');

    // await singleFileUploadProvision.click();

    await singleFileUploadProvision.setInputFiles('tests/assets/CM00001308_915751_05132025.pdf');

    await page.waitForTimeout(5000);

})

test('Upload multiple files', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    const multipleFilesUploadProvision= await page.locator('[id="multipleFilesInput"]');

    // await singleFileUploadProvision.click();

    let files= getFilesInAnArray("assets");

    await multipleFilesUploadProvision.setInputFiles(files);

    await page.waitForTimeout(5000);

    await expect( await page.locator('#multipleFilesStatus') ).not.toBeVisible();

    await page.getByRole('button', {name: 'Upload Multiple Files'}).click();

    await expect( await page.locator('#multipleFilesStatus') ).toBeVisible();

    // Unselect selected files
    // await multipleFilesUploadProvision.setInputFiles([]);

    await page.waitForTimeout(5000);

})


function getFilesInAnArray(directoryName){

    const assetDir= path.join(__dirname, "assets");

    const files= fs.readdirSync(assetDir);

    let appendedFiles= [];

    for(let e of files){
        appendedFiles.push("tests/assets/"+ e);
    }

    return appendedFiles;
}