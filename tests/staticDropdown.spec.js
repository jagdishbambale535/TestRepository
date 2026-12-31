const { test, expect } = require('@playwright/test');

test('staticDropdown @regression', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    await page.locator('#username').fill('rahulshettyacademy');
    await page.screenshot({ path: "ss1.png" });
    await page.locator('#password').fill("Learning@830$3mK2");
    await page.locator('.checkmark').last().check();
    await page.locator('button#cancelBtn').click();
    await page.locator('select.form-control').selectOption("Teacher");
    await page.locator('input#terms').click();

    const doclink = page.locator("[href*='documents-request']");
    const [newPage] = await Promise.all(

        [
            context.waitForEvent('page'),
            doclink.click(),

        ])

    const text = await newPage.locator('p.red').textContent();
    console.log(text);


    //await page.getByRole('button',{name : "Sign In"}).click();


});
