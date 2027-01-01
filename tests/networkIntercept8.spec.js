const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures');
const noOrderPayload = { data: [], message: "No Orders" };

customtest("@regression this is networkIntercept", async ({ authinticatedPage }) => {
    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const respons = await route.fetch();
            await route.fulfill({ respons, json: noOrderPayload });

            await authinticatedPage.locator("button[routerlink*='myorders']").click();
            await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
            console.log(await authinticatedPage.locator(".mt-4").textContent());
            await authinticatedPage.screenshot({ path: 'noOrders8.png' });
        })
})
