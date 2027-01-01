const { test, expect } = require('@playwright/test');
const {LoginPage} = require('../PageObjects/clientApp_PO2_login');

const clientUrl = 'https://rahulshettyacademy.com/client/#/auth/login';
const userName = 'jagdishbambale143@gmail.com';
const password = 'JBambale@0112';
const productName = 'ZARA COAT 3';

test('customer can place an order and verify it in order history', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.goTo();
    await loginPage.login(userName,password);


    await expect(page).toHaveURL(/#\/dashboard\/dash/);
    const productCard = page.locator('.card-body').filter({
        has: page.getByRole('heading', { name: productName, exact: true })
    });
    await expect(productCard).toHaveCount(1);
    await productCard.getByRole('button', { name: /Add To Cart/ }).click();

    const navigation = page.getByRole('navigation');
    await navigation.getByRole('button', { name: /Cart/ }).click();
    await expect(page.getByRole('heading', { name: 'My Cart' })).toBeVisible();
    await expect(page.getByRole('heading', { name: productName, exact: true })).toBeVisible();
    await page.getByRole('button', { name: /Checkout/ }).click();

    await expect(page.getByText(productName, { exact: true })).toBeVisible();
    await page.locator('.field.small').filter({ hasText: 'CVV Code' }).locator('input').fill('123');
    await page.locator('.field').filter({ hasText: 'Name on Card' }).locator('input').fill('Playwright Test');
    await page.getByPlaceholder('Select Country').pressSequentially('ind', { delay: 150 });
    const countryOptions = page.locator('.ta-results');
    await expect(countryOptions).toContainText('India');
    await countryOptions.getByText('India', { exact: true }).click();
    await page.getByText('Place Order', { exact: true }).click();

    await expect(page.locator('.hero-primary')).toHaveText('Thankyou for the order.');
    const orderIdLocator = page.locator('.em-spacer-1 .ng-star-inserted');
    await expect(orderIdLocator).toBeVisible();
    const orderIdMatch = (await orderIdLocator.textContent()).match(/[a-f0-9]{24}/i);
    expect(orderIdMatch).not.toBeNull();
    const orderId = orderIdMatch[0];

    
    await navigation.getByRole('button', { name: /ORDERS/ }).click();
    const orderRow = page.getByRole('row').filter({ hasText: orderId });
    await expect(orderRow).toBeVisible();
    await orderRow.getByRole('button', { name: /view/i }).click();
    await expect(page.locator('.title')).toContainText(productName);
    await expect(page.locator('p.text').first()).toContainText(userName);
});
