// Testing automatic Jenkins CI execution using Poll SCM

const { test, expect, request } = require('@playwright/test');

test('cars ', async ({ page }) => {
    await page.goto('https://www.carwale.com/maruti-suzuki-cars');

    const brezza = page.getByRole('heading', { name: 'Maruti Brezza' });
    await brezza.waitFor();
    await brezza.click();
//this is just to test ci
});