const { test, expect } = require('@playwright/test');
const userName = "jagdishQA1@gmail.com";
const password = "JBambale@0112";
const BASE_URL = "https://eventhub.rahulshettyacademy.com";

exports.customEvent = test.extend({
    eventLogin: async ({ page }, use) => {
        await page.goto(BASE_URL);
        await page.getByPlaceholder('you@email.com').fill(userName);
        await page.getByLabel('Password').fill(password);
        await page.getByRole('button', { name: 'Sign In' }).click();
        await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
        await use(page);
    }
})