import { test, expect,request } from '@playwright/test';
const {customtest} = require('../utils/fixtures');
const fakePayload = { data: [], message: "No Orders" };

customtest("networkIntercept1 @regression",async({authinticatedPage})=>{
    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>{
            const response = await route.fetch();
            await route.fulfill({response, json: fakePayload });
        });

         await authinticatedPage.locator("button[routerlink*='myorders']").click();
        await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
        console.log(await authinticatedPage.locator(".mt-4").textContent());


})