const { customTest } = require('../utils/fixture5.js');
// ssss
const {test,expect} = require('@playwright/test');

customTest("This is the fixture demo 5 @regression", async ({ loginPage, createOrder,data }) => {

    await loginPage.goto(data.clientUrl);
    await loginPage.locator("button[routerlink*='myorders']").click();
    await loginPage.locator('tbody').waitFor();
    await expect(loginPage.getByText(createOrder.orderId)).toBeVisible();
    const rows = await loginPage.locator('tbody tr');

    await loginPage.locator('tbody tr').filter({ hasText: createOrder.orderId }).getByRole("button", { name: "view" }).click();

    const ordersumid = await loginPage.locator('.col-text').textContent();
    expect(createOrder.orderId.includes(ordersumid)).toBeTruthy();

    const billemail = await loginPage.locator('p[class="text"]').first().textContent();
    expect(billemail).toContain(data.username);

    const sumTitle = await loginPage.locator('.title').textContent();
    expect(sumTitle).toContain(data.productName);
})
