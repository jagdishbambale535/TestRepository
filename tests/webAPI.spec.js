const { test, expect, request } = require('@playwright/test');
const myPayload = {userEmail: "jagdishbambale143@gmail.com", userPassword: "JBambale@0112"};
const OrderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;

test.beforeAll(async () => {

        //loging API and get token
        const apiContext = await request.newContext();
        const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",

    {
        data:myPayload
    } )

    expect(loginResponse.ok()).toBeTruthy();
    const ResponseJson = await loginResponse.json();
    token = ResponseJson.token;
    console.log(token);

    //Create order API and get orderId

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data: OrderPayload,

        headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
        }


    });
    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});


test ('9dec26 @regression', async ({page}) => {


   await page.addInitScript(value => {
    window.localStorage.setItem('token', value);
    
     }, token);   

const username = "jagdishbambale143@gmail.com";
const password = "JBambale@0112"
   const productName = 'ZARA COAT 3';
    // const browser = await chromium.launch();
    // const page = await browser.newPage();
     await page.goto('https://rahulshettyacademy.com/client/');
    // console.log(await page.title());
    // await expect(page).toHaveTitle("Let's Shop");
    // expect(await page.screenshot()).toMatchSnapshot('login.png');
    // await page.locator('input[formcontrolname="userEmail"]').fill("jagdishbambale535@gmail.com");
    // await expect(page.locator('input[formcontrolname="userEmail"]')).toBeVisible();
    // await page.locator('#userPassword').pressSequentially("JBambale@0112",{delay:120});
    // await expect(page.locator('#userPassword')).toBeVisible();
    // await page.getByText('Login').click();
//     await page.locator('div.card-body').first().waitFor();
//     // expect(await page.screenshot()).toMatchSnapshot('landing.png');
//     const products = await page.locator('div.card-body');
//     console.log(await products.count());
//        const titles = await page.locator(".card-body b").allTextContents();
//    console.log(titles); 
//    const count = await products.count();
//    for (let i = 0; i < count; ++i) {
//       if (await products.nth(i).locator("b").textContent() === productName) {
//          //add to cart
//          await products.nth(i).locator("text= Add To Cart").click();
//          break;
//       }
//    }


//     await page.locator("[routerlink*='cart']").click();
//     await page.locator("div li").first().waitFor();
//     const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
//     expect(bool).toBeTruthy();
//     await page.locator("text=Checkout").click();

//     await page.locator("input[type*='text']").nth(1).fill("256");
//     await page.locator("input[type*='text']").nth(2).fill("Test Card");
//     await page.locator("input[type*='text']").nth(3).fill("rahulshettyacademy");
//     await page.locator('[type="submit"]').click();
//     console.log(await page.locator('text=* Coupon Applied').textContent());
//     expect( page.locator('text=* Coupon Applied')).toContainText("* Coupon Applied");
//     const Loggedmail = await page.locator('.user__name [style*="color"]').textContent();
//     console.log(Loggedmail);
//     expect(page.locator('.user__name [style*="color"]')).toHaveText(username);

//     await page.locator('[placeholder="Select Country"]').pressSequentially("ind", { delay:150 });

//    const dropedown = await page.locator('.ta-results');
//    await dropedown.waitFor();

//    const optionsCount = await dropedown.locator("button").count();

//    for(let i = 0 ; i< optionsCount; ++i)
//     {
//         const text = await dropedown.locator("button").nth(i).textContent();
//         if(  text===" India")
//         {
//             await dropedown.locator("button").nth(i).click();
//             break;
//         }

//    }

//    await page.locator('.action__submit').click();
//    const orderdone =   await page.locator('.hero-primary').textContent();
//    console.log(orderdone);
//    expect(await page.locator('.hero-primary')).toHaveText(" Thankyou for the order. ");
//    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
//    console.log(orderId);

   await page.locator("button[routerlink*='myorders']").click();
   await page.locator('tbody').waitFor();
   const rows = await page.locator('tbody tr');

   for (let i = 0; i < await rows.count();i++ )
   {
     const rowOrderId = await rows.nth(i).locator("th").textContent();
     if(orderId.includes(rowOrderId))
        {

            await rows.nth(i).locator("button").first().click();
            break;
     }
   }

   const ordersumid = await page.locator('.col-text').textContent();
   expect(orderId.includes(ordersumid)).toBeTruthy();

   const billemail = await page.locator('p[class="text"]').first().textContent();
   expect(billemail).toContain(username);
    
    const sumTitle =  await page.locator('.title').textContent();
    expect(sumTitle).toContain(productName);


    

});