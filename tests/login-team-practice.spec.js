const { test, expect } = require('@playwright/test');

test('Login page validation', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
// TODO: Move locators to LoginPage POM
    await expect(page.locator('#user-name')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('#login-button')).toBeVisible();
});