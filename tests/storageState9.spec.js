const { test, expect } = require('@playwright/test');
const data = JSON.parse(JSON.stringify(require('../testData/eventHub_data.json')))

let webContext;

test.beforeAll(async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto(data.BASE_URL);
    await page.getByPlaceholder('you@email.com').fill(data.userName);
    await page.getByLabel('Password').fill(data.password);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
    await page.getByText('Admin').click();
    await context.storageState({ path: 'state9.json' });
    webContext = await browser.newContext({ storageState: 'state9.json' });

})

test("this state9", async () => {
    const page = await webContext.newPage();
    await page.goto(data.BASE_URL);

})