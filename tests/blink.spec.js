const {test , expect} = require('@playwright/test');

test('blinking text', async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/seleniumPractise");
    const docublink = page.locator('[href*="https://rahulshettyacademy.com/qa-career-accelerator-job-ready"]');
    //await expect(docublink).toHaveAttribute("class","cart-header-navlink blinkingText");
})

