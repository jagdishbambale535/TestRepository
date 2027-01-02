const {test,expect,request}= require('@playwright/test');
const loginData  = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" } ;
let token;
test.beforeAll(async({request})=>{

    const response = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: loginData
        }
    )
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    token = responseBody.token;

})

test("@regression this is addinit9",async({page})=>{

    await page.addInitScript(value=>{
        window.localStorage.setItem('token',value)
    },token)

    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash");

})