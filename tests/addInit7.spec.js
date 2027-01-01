const {test,expect,request}= require('@playwright/test');
const loginPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
let token;

test.beforeAll(async({request})=>{
    const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:loginPayload
        });

        expect(loginResponse.status()).toBe(200);
        const loginResponseJson = await loginResponse.json();
        token = await loginResponseJson.token;
})

test("this is addint7 @regression",async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value)
    },token);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");
})