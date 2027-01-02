const base = require('@playwright/test');
const { request , expect } = require('@playwright/test');
const myPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest = base.test.extend({
    loginPage: async({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator('#userEmail').fill("jagdishbambale143@gmail.com");
        await page.locator('#userPassword').fill("JBambale@0112");
        await page.locator('.login-btn').click();
        await page.waitForLoadState('networkidle');
        await use(page);
    },

    createOrder:async({request},use)=>{
        const loginResponse= await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data:myPayload
            });
            expect(loginResponse.status()).toBe(200);
            const loginResponseJson = await loginResponse.json();
            const token = await loginResponseJson.token;

            //Create Order

           const orderResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: orderPayload,
                    headers:{
                       'Authorization': token,
                'Content-Type': 'application/json'
                    }
                });
                expect(orderResponse.status()).toBe(201);
                const orderResponseJson = await orderResponse.json();
                const orderId = await orderResponseJson.orders[0];
                await use({token,orderId});
    },

    testingData:{
        clientUrl: "https://rahulshettyacademy.com/client",
        username: "jagdishbambale143@gmail.com",
        productName: "ZARA COAT 3"
    }
})