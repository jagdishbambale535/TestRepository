// const { test, expect, request } = require('@playwright/test');
const { customtest } = require('../utils/fixtures');
const noOrderPayload = { data: [], message: "No Orders" };


customtest("This is the networkIntercept3 demo", async ({ authinticatedPage }) => {

    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = route.fetch();
            await route.fulfill({ response, json: noOrderPayload });
        });

    await authinticatedPage.locator("button[routerlink*='myorders']").click();
    await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await authinticatedPage.locator(".mt-4").textContent());
    await authinticatedPage.screenshot({path:'noOrders3.png'});

})