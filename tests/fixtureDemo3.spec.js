const { test, expect, request } = require('@playwright/test');
const { customFixture } = require('../utils/fixture3.js');
const data = JSON.parse(JSON.stringify(require('../testData/fixtureDemo3.json')));

customFixture("fixtureDemo3 @regression", async ({ loginPage, createOrder}) => {
    await loginPage.goto("https://rahulshettyacademy.com/client");
    await loginPage.locator("button[routerlink*='myorders']").click();
    await loginPage.locator('tbody').waitFor();
    await loginPage.locator('tbody tr').filter({ hasText: createOrder.orderId }).getByRole("button", { name: "view" }).click();
    const ordersumid = await loginPage.locator('.col-text').textContent();
    expect(createOrder.orderId.includes(ordersumid)).toBeTruthy();
    const billemail = await loginPage.locator('p[class="text"]').first().textContent();
    expect(billemail).toContain(data.username);
    const sumTitle = await loginPage.locator('.title').textContent();
    expect(sumTitle).toContain(data.productName);


})