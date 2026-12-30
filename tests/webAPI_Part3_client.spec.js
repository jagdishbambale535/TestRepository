const { test, expect, request } = require('@playwright/test');
const loginPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
let token;


test.beforeAll(async () => {

    const apiContext = await request.newContext();
    const response = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginPayload

        })
    await expect(response.status()).toBe(200);
    const responseJson = await response.json();
    token = responseJson.token;
    console.log(token);

});

test("addintScript @regression", async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, token);
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

})