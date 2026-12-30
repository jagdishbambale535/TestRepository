const { expect } = require('@playwright/test');
const { customtest } = require("../utils/fixture2.js");


customtest('This is a fixture demo2 @regression', async({authenticatedPage,createorder,testDataOrder})=>{

    await authenticatedPage.goto("https://rahulshettyacademy.com/client");
    await authenticatedPage.locator("button[routerlink*='myorders']").click();
   await authenticatedPage.locator('tbody').waitFor();
   await expect(authenticatedPage.getByText(createorder.orderId)).toBeVisible();
   const rows = await authenticatedPage.locator('tbody tr');
   
    await authenticatedPage.locator('tbody tr').filter({hasText:createorder.orderId}).getByRole("button",{name : "view"}).click();
   
      const ordersumid = await authenticatedPage.locator('.col-text').textContent();
      expect(createorder.orderId.includes(ordersumid)).toBeTruthy();
   
      const billemail = await authenticatedPage.locator('p[class="text"]').first().textContent();
      expect(billemail).toContain(testDataOrder.username);
       
       const sumTitle =  await authenticatedPage.locator('.title').textContent();
       expect(sumTitle).toContain(testDataOrder.productName);
   
   
})