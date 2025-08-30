import {test, expect} from '@playwright/test';

test('frames', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // Using frame object- (.frame) goto approach
    /*
    const allFrames= await page.frames();
    console.log(allFrames.length);

    // Using name of the frame
    // await page.frame({name: 'The name here'})

    // Using url
    const frameOne= await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_1.html'});

    await frameOne.locator("input[name='mytext1']").fill('Afzhal Ahmed baby!');
    */

    // Using 'frameLocator'
    const frameOne= await page.frameLocator( 'frame[src="frame_1.html"]' );
    await frameOne.locator('input[name="mytext1"]').fill("Ketta payan sir");

    await page.waitForTimeout(3000);


})