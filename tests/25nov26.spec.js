const { test, expect,request } = require('@playwright/test');
const { chromium } = require('playwright');
const apiPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
let token;

test.beforeAll(async ()=>
    {

        const apIcontext = await request.newContext();
        const logiNr = await apIcontext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {


                data: apiPayload
            })
            expect(logiNr.ok()).toBeTruthy();
            const loginReJson = await logiNr.json();
            token = loginReJson.token;
            console.log(token);
        


})
test ('25nov26', async () => {

    const pass = "JBambale@0112";
    //Adding this in git

    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");
    expect(await page.screenshot()).toMatchSnapshot('login.png');
    await page.locator('input[formcontrolname="userEmail"]').fill("jagdishbambale535@gmail.com");
    await expect(page.locator('input[formcontrolname="userEmail"]')).toBeVisible();
    await page.locator('#userPassword').pressSequentially("JBambale@0112",{delay:120});
    await expect(page.locator('#userPassword')).toBeVisible();
    await page.getByText('Login').click();
    await page.locator('div.card-body').first().waitFor();
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
    const products = await page.locator('div.card-body');
    console.log(await products.count());


    await browser.close();

});