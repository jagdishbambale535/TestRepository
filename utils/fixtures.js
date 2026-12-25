const base = require('@playwright/test');

const { request , expect } = require('@playwright/test');
const myPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest =  base.test.extend(
{
    authinticatedPage: async ({browser}, use)=>{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('#userEmail').fill("jagdishbambale143@gmail.com");
    await page.locator('#userPassword').fill("JBambale@0112");
    await page.locator('.login-btn').click();
    await page.waitForLoadState('networkidle');
    await use(page);

    //teardown code ----this code will run after completion of the test
    //We can do clear DB connections 
    //Deleting the data which you created during the test
    await context.close();
    
    },

    createOrder: async ({request}, use)=>{
         //loging API and get token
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
        const orderId = orderResponseJson.orders[0];
            console.log("Order ID -->", orderId);


        await use({token, orderId});
    
    },

    testDataForOrder:{

 username : "jagdishbambale143@gmail.com",
password : "JBambale@0112",
productName : 'ZARA COAT 3',  
},
})