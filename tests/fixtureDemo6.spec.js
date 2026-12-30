const { test, expect } = require('@playwright/test');

const { costomTest } = require('../utils/fixture6.js');

costomTest("This is the fixture6 @regression", async ({ loginPage, apiLoginCreateOrder, testData }) => {

    await loginPage.goto(testData.clientUrl);
    await loginPage.locator("button[routerlink*='myorders']").click();
    await loginPage.locator('tbody').waitFor();
    await expect(loginPage.getByText(apiLoginCreateOrder.orderId)).toBeVisible();
    const rows = await loginPage.locator('tbody tr');

    await loginPage.locator('tbody tr').filter({ hasText: apiLoginCreateOrder.orderId }).getByRole("button", { name: "view" }).click();

    const ordersumid = await loginPage.locator('.col-text').textContent();
    expect(apiLoginCreateOrder.orderId.includes(ordersumid)).toBeTruthy();
    const billemail = await loginPage.locator('p[class="text"]').first().textContent();
    expect(billemail).toContain(testData.username);

    const sumTitle = await loginPage.locator('.title').textContent();
    expect(sumTitle).toContain(testData.productName);

})