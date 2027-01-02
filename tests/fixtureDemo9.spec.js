const {customtest} = require('../utils/fixture9');
const {expect } = require('@playwright/test');

customtest("fixtureDemo9 @rgression",async ({loginPage,createOrder,testingData})=>{
  await loginPage.goto(testingData.clientUrl);
     await loginPage.locator("button[routerlink*='myorders']").click();
     await loginPage.locator('tbody').waitFor();
     await expect(loginPage.getByText(createOrder.orderId)).toBeVisible();
     const rows = await loginPage.locator('tbody tr');
 
     await loginPage.locator('tbody tr').filter({ hasText: createOrder.orderId }).getByRole("button", { name: "view" }).click();
 
     const ordersumid = await loginPage.locator('.col-text').textContent();
     expect(createOrder.orderId.includes(ordersumid)).toBeTruthy();
     const billemail = await loginPage.locator('p[class="text"]').first().textContent();
     expect(billemail).toContain(testingData.username);
 
     const sumTitle = await loginPage.locator('.title').textContent();
     expect(sumTitle).toContain(testingData.productName);
 

})