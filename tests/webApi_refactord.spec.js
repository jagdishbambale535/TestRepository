const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures');
const myPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

customtest ('9dec26 @regression', async ({page,createOrder,testDataForOrder}) => {


   await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
    
     }, createOrder.token);   

     await page.goto('https://rahulshettyacademy.com/client/');
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator('tbody').waitFor();
   const rows = await page.locator('tbody tr');

   await page.locator('tbody tr').filter({hasText:createOrder.orderId}).getByRole("button",{name : "view"}).click();

   const orderIdDetails = await page.locator('.col-text').textContent();
   expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();

//    const billemail = await page.locator('p[class="text"]').first().textContent();
//    expect(billemail).toContain(testDataForOrder.username);
    
//     const sumTitle =  await page.locator('.title').textContent();
//     expect(sumTitle).toContain(testDataForOrder.productName);
});