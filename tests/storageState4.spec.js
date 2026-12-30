const { test, expect } = require('@playwright/test');
import testData from '../testData/eventHub_data.json';
let webContext;

test("this is the storage state4 @regression", async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(testData.BASE_URL);
    await page.getByPlaceholder('you@email.com').fill(testData.userName);
    await page.getByLabel('Password').fill(testData.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.getByText('Admin').click();
    await context.storageState({path:'storageState4.json'});
    webContext = await browser.newContext({ storageState: 'storageState4.json' });

});

test("using the storageState4 @regression", async () => {

    const page = await webContext.newPage();

    await page.goto(testData.BASE_URL);

})