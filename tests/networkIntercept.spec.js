const {test,expect,request}= require('@playwright/test');
const {customtest} = require('../utils/fixtures');
const fakePayLoadOrders = { data: [], message: "No Orders" };
const fakePayLoadOrder2 = {"message":"No Product in Cart"};



customtest("Network Interception @regression",async ({authinticatedPage})=>{

    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route =>{
            const response = await route.fetch();
            await route.fulfill({response,json: fakePayLoadOrders});
        });

        await authinticatedPage.locator("button[routerlink*='myorders']").click();

             await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
      console.log(await authinticatedPage.locator(".mt-4").textContent());
      await authinticatedPage.screenshot({path:'NoOrders.png'});
});

customtest("Network Interception2 @regression",async ({authinticatedPage})=>{

    await authinticatedPage.route("https://rahulshettyacademy.com/api/ecom/user/get-cart-products/6acb0eb72be7a4bc2b9c2417",
        async route =>{
            const response = await route.fetch();
            await route.fulfill({response, json: fakePayLoadOrder2});
        });

        await authinticatedPage.locator('[routerlink="/dashboard/cart"]').first().click();

             //await authinticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/user/get-cart-products/6acb0eb72be7a4bc2b9c2417");
      await expect( authinticatedPage.getByRole('heading', { name: 'No Products in Your Cart !' })).toBeVisible();
     
      await authinticatedPage.screenshot({path:'NoCart.png'});
});
