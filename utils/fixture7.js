const { test, expect, request } = require('@playwright/test');
const loginPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
const OrderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

exports.customtest = test.extend({
    loginPage: async ({ page }, use) => {

        await page.goto("https://rahulshettyacademy.com/client");
        await page.getByPlaceholder('email@example.com').fill("jagdishbambale143@gmail.com");
        await page.getByPlaceholder('enter your passsword').fill("JBambale@0112");
        await page.getByRole('button', { name: 'Login', exact: true }).click();
        await use(page);
    },
    createOrder: async ({ request }, use) => {
        const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: loginPayload,
            });
        expect(loginResponse.status()).toBe(200);
        const loginResponseJson = await loginResponse.json();
        const token = await loginResponseJson.token;
        console.log("Token->", token);
        //creat order
        const OrderResponse = await request.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: OrderPayload,
                headers: {
                    'authorization': token,
                    'Content-type': 'application/json'
                }
            });
        expect(OrderResponse.status()).toBe(201);
        const orderResponseJson = await OrderResponse.json();
        const orderId = await orderResponseJson.orders[0];
        await use({ token, orderId });
    },
    testingData:
    {
        clientUrl: "https://rahulshettyacademy.com/client/#/auth/login",
        username: "jagdishbambale143@gmail.com",
        password: "JBambale@0112",
        productName: "ZARA COAT 3"
    }


})