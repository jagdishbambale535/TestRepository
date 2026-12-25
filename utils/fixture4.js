const base = require('@playwright/test');
const myPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const {request,expect} =require('@playwright/test');

exports.customtest = base.test.extend({
    authenticatedPage: async ({page},use)=>{

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill("jagdishbambale143@gmail.com");
    await page.locator('#userPassword').fill("JBambale@0112");
    await page.locator('.login-btn').click();
    await page.waitForLoadState('networkidle');
    await use(page);
    },

    createorder: async ({request},use)=>{

                const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        
            {
                data:myPayload
            } )
        
            expect(loginResponse.ok()).toBeTruthy();
            const ResponseJson = await loginResponse.json();
            const token = ResponseJson.token;
            console.log("Token-->",token);
        
            //Create order API and get orderId
        
            const orderResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {
                    data: OrderPayload,
        
                headers: {
                    'Authorization': token,
                    'Content-Type': 'application/json'
                }
        
        
            });
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            const orderId = await  orderResponseJson.orders[0];
            console.log("OrderID-->",orderId)

            await use({token , orderId});

    },

    testDataOrder:{
   username : "jagdishbambale143@gmail.com",
   password : "JBambale@0112",
   productName : 'ZARA COAT 3',
    }
})