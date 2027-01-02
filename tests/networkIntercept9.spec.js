const {test,expect} = require('@playwright/test');
const {customtest} = require('../utils/fixtures');
const dummyPayload = { data: [], message: "No Orders" };

customtest("Network intercept9 @regression",async({authinticatedPage})=>{
  
    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
            const response = await route.fetch();
            await route.fulfill({response,json:dummyPayload});
        });
         await authinticatedPage.locator("button[routerlink*='myorders']").click();
            await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
            console.log(await authinticatedPage.locator(".mt-4").textContent());
            await authinticatedPage.screenshot({ path: 'noOrders9.png' });
})
