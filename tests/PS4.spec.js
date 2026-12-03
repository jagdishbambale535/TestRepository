const {test,expect,request} = require('@playwright/test');
const lPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
let token;

test.beforeAll(async ()=>
   {
      const apiContext = await request.newContext();
      const loginResponce = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
   data:lPayload

})
expect(loginResponce.ok()).toBeTruthy();
const loginResponceJson  = await loginResponce.json();
 token = loginResponceJson.token;
console.log(token);

})


test('Practice first TC', async ({page})=>
{

    await page.addInitScript(value =>
    {
        window.localStorage.setItem('token',value);
    },token    );

 
    await page.goto("https://rahulshettyacademy.com/client");
    // await page.locator('#userEmail').fill(email);
    // await page.locator('#userPassword').fill('JBambale@0112');
    // await page.locator('.login-btn').click();
       const email = "jagdishbambale143@gmail.com";
    const productName = "zara coat 3";

    await page.waitForLoadState('networkidle');
    const products = await page.locator('.card-body b');
    console.log(await page.locator('.card-body b').first().textContent());
    const alltitles = await page.locator('.card-body b').allTextContents();
    console.log(alltitles);
    await page.pause();


});