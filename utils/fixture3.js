const baseTest = require('@playwright/test');
const { expect, test } = require('@playwright/test');
const { json } = require('node:stream/consumers');
const data = JSON.parse(JSON.stringify(require('../testData/fixtureDemo3.json')));
const myPayload = { userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112" };
const OrderPayload = { orders: [{ country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68" }] };

exports.customFixture = baseTest.test.extend({
    loginPage: async ({ page }, use) => {

        await page.goto('https://rahulshettyacademy.com/client/');
        console.log(await page.title());
        await expect(page).toHaveTitle("Let's Shop");
        //expect(await page.screenshot()).toMatchSnapshot('login.png');
        await page.locator('input[formcontrolname="userEmail"]').fill(data.username);
        await expect(page.locator('input[formcontrolname="userEmail"]')).toBeVisible();
        await page.locator('#userPassword').fill(data.password);
        await expect(page.locator('#userPassword')).toBeVisible();
        await page.getByText('Login').click();
        await page.locator('div.card-body').first().waitFor();
        await use(page);


    },

    createOrder: async ({ request }, use) => {

        //loging API and get token
        const loginResponse = await request.post("https://rahulshettyacademy.com/api/ecom/auth/login",

            {
                data: myPayload
            })

        expect(loginResponse.ok()).toBeTruthy();
        const ResponseJson = await loginResponse.json();
        const token = ResponseJson.token;
        console.log(token);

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
        await use({ token, orderId });

    },

    testDataCredentials: {

        username: "jagdishbambale143@gmail.com",
        password: "JBambale@0112",
        productName: "ZARA COAT 3"


    }
})