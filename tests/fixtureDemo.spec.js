const {expect } = require('@playwright/test');
const {customtest}= require('../utils/fixtures.js');
//const {AfterAll} = require('@cucumber/cucumber');

customtest('fixtureDemo @regression',async ({authinticatedPage,createOrder,testDataForOrder})=>
{
    await authinticatedPage.goto("https://rahulshettyacademy.com/client");
       await authinticatedPage.locator("button[routerlink*='myorders']").click();
   await authinticatedPage.locator('tbody').waitFor();
   await expect(authinticatedPage.getByText(createOrder.orderId)).toBeVisible();

   console.log(testDataForOrder.productName);
   //from here the teardown code will run


})