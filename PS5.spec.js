const {test,expect}  = require('@playwright/test');

test('window handelling', async ({browser})=>
{

    const context =await browser.newContext();
    const page = await context.newPage();
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const doclink = await page.locator("[href*='documents-request']");

     const [neewPage] = await Promise.all (
        [
            context.waitForEvent('page'),
            doclink.click(),

        ]
     )

     const text = await neewPage.locator(".red").textContent();
     const arraytext = await text.split("@");
     const domain = arraytext[1].split(" ")[0];
     //console.log(domain);

     await page.locator("#username").fill(domain);

console.log(await page.locator("#username").inputValue());

     await page.pause();






});