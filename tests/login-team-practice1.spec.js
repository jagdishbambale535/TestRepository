const { test, expect } = require('@playwright/test');
 
test('Login page validation @regression', async ({ page }) => {
 // TODO: Move locators to LoginPage POM
    await page.goto('https://www.saucedemo.com/');
 
    await expect(page.locator('#user-name')).toBeVisible();
 
    await expect(page.locator('#password')).toBeVisible();
 
    await expect(page.locator('#login-button')).toBeVisible();
 
});
