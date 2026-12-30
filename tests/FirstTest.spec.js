require('@playwright/test');

const {test} = require('@playwright/test');

test('firt TC @regression',async ({browser})=>
{
    //const context = await browser.newContext();
    const page = await browser.newPage(); 
    await page.goto("https://amazon.in");

});

test('2nd TC @regression',async ({page})=>
{
 
    await page.goto("https://www.naukri.com");

});