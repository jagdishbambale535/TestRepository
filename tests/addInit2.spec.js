const {test,expect,request} = require('@playwright/test');
const loginPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
let token;

test.beforeAll(async ({request})=>{

    const response = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        });

        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        token = responseJson.token;

});

test("Addint Script 2", async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value)
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

    await page.pause();
})