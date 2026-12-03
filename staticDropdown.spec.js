const {test, expect} = require('@playwright/test');

test('staticDropdown',async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise");
    const userName = await page.locator('#username');
    await userName.waitFor(); 
    await userName.fill("rahulshettyacademy");
    await page.getByRole("textbox",{name:"Password"}).fill("Learning@830$3mK2");
    await page.locator('span.checkmark').last().check();
    const toasterText = await page.locator('.modal-body').textContent();
    console.log(toasterText); 
     expect(toasterText).toContain("You will be limited to only fewer functionalities of the app. Proceed?");
    await page.locator('#cancelBtn').click(); 
    // await page.getByRole("button",{name:"Okay"}).click();
    const dropDown =  page.locator('select.form-control');
     await dropDown.selectOption("Student");
     await page.locator('#terms').check();
     const docLink = page.locator("[href*='documents-request']");


     const [newPage] = await Promise.all(

        [
            context.waitForEvent('page'),
            docLink.click(),

        ])

        const text = newPage.locator('p.red').textContent();
        console.log(text);


     //await page.getByRole('button',{name : "Sign In"}).click();
     await page.pause();


});
