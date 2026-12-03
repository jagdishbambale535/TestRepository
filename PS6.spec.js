const {test, expect} = require('@playwright/test');


test('Web client login', async ({browser})=>{

    const userName = "jagdishbambale143@gmail.com";
    const PassWord = "JBambale@0112";
    const products = page.locator('.card-body');
    const productName1 = 'iphone 13 pro';
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill(userName);
    await page.locator('#userPassword').fill(PassWord);
    await page.locator('.login-btn').click();
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').last().waitFor();
    const title = await page.locator('.card-body b').allTextContents();
    console.log(title);
    const count = await products.count();
    for (let i = 0; i< count ; i++)
    {
        if(await products.nth(i).locator("b").textContent() === productName1);
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;

        }
    }


}

)