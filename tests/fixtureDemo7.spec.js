const { customtest } = require('../utils/fixture7');
const { test, expect, request } = require('@playwright/test');

customtest("This is fixtureDemo7 @regression", async ({ loginPage, createOrder, testingData }) => {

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

    // loginPage.on('request',request => console.log(request.url()));
    // loginPage.on('request',Response => console.log(Response.url(),Response.status()));
})