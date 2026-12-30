const { test, expect } = require('@playwright/test');
import testData from '../testData/eventHub_data.json';
let webContext;
test.beforeAll(async ({ browser }) => {


    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(testData.BASE_URL);
    await page.getByPlaceholder('you@email.com').fill(testData.userName);
    await page.getByLabel('Password').fill(testData.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.getByText('Admin').click();
    await context.storageState({ path: 'storageState3.json' });
    webContext = await browser.newContext({ storageState: 'storageState3.json' })

});

test("Verfiy the login with storage state3 @regression", async () => {

    const page = await webContext.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com");
})