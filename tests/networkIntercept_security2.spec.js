import {test,expect} from '@playwright/test';

test("networkIntercept_security1 @regression",async({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByRole('textbox', { name: 'email@example.com' }).click();
    await page.getByRole('textbox', { name: 'email@example.com' }).fill('jagdishbambale143@gmail.com');
    await page.getByRole('textbox', { name: 'enter your passsword' }).click();
    await page.getByRole('textbox', { name: 'enter your passsword' }).fill('JBambale@0112');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('button', { name: '   ORDERS' }).click();

    

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route=> route.continue({url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6"})
    );


    await page.getByRole('button', { name: 'View' }).first().click();
    await expect(page.getByText("You are not authorize to view this order")).toBeVisible();
    

    });