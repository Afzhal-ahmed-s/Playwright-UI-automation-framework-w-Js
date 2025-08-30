import {test, expect} from '@playwright/test';

test('Inner frames', async({page})=>{

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frameThree= await page.frame({url: 'https://ui.vision/demo/webtest/frames/frame_3.html'});

    const childFramesofFrameThree= await frameThree.childFrames();

    await childFramesofFrameThree[0].getByRole('radio', {'name': "I am a Human"}).check();

    await page.waitForTimeout(3000)

})