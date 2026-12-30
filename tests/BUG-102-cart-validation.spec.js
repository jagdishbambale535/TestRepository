const { test, expect } = require('@playwright/test');

test('BUG-102: Verify shopping cart total @regression', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('#add-to-cart-sauce-labs-bike-light').click();

    await page.locator('.shopping_cart_link').click();

    await expect(page.locator('.cart_item')).toHaveCount(2);

    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Jagdish');
    await page.locator('#last-name').fill('QA');
    await page.locator('#postal-code').fill('411001');

    await page.locator('#continue').click();

    const prices = await page.locator('.inventory_item_price').allTextContents();

    const expectedTotal = prices.reduce(
        (sum, price) => sum + Number(price.replace('$', '')),
        0
    );

    const actualTotalText = await page.locator('.summary_subtotal_label').textContent();

    const actualTotal = Number(actualTotalText.match(/\$([\d.]+)/)[1]);

    expect(actualTotal).toBeCloseTo(expectedTotal, 2);

});
