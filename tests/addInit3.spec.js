const {test,expect,request} = require('@playwright/test');
const myPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
let token;

test.beforeAll(async ({request})=>{
        
            const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data: myPayload
                });
            expect(loginResponse.status()).toBe(200);
            const responseJson = await loginResponse.json();
            token = await responseJson.token;
             console.log("Token-->",token);
});

test("this is addintscript demo 3 @regression", async ({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token', value)
    }, token);

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

})