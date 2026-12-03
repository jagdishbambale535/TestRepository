const { test } = require('@playwright/test');

test('make my trip', async ({ browser }) => {

    const context = await browser.newContext({
        ignoreHTTPSErrors: true
    });

    const page = await context.newPage();

    await page.goto('https://www.makemytrip.com/', {
        waitUntil: 'domcontentloaded'


    });
        await page.getByLabel("From").fill("pune");
    await page.locator('li[role="option"]').first().click();

});





// const {test, expect} = require('@playwright/test');

// test('make my trip', async ({page})=>{
//     await page.goto("https://www.makemytrip.com/flights");
//     await page.waitForLoadState('networkidle');
//     await page.getByLabel("From").fill("pune");
//     await page.locator('li[role="option"]').first().click();

// });

