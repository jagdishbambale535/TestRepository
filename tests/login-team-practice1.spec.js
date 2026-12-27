const { test, expect } = require('@playwright/test');
 //add the page object
test('Login page validation', async ({ page }) => {
 // TODO: Move locators to LoginPage POM
    await page.goto('https://www.saucedemo.com/');
 
    await expect(page.locator('#user-name')).toBeVisible();
 
    await expect(page.locator('#password')).toBeVisible();
 
    await expect(page.locator('#login-button')).toBeVisible();
 
});
