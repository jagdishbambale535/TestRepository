const { test, expect} = require('@playwright/test')

test('test01oct26 @regression', async ({page})=>{

    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    console.log(await page.title());
    expect(page).toHaveTitle("EventHub — Discover & Book Events");
    await page.locator('#email').pressSequentially("jagdishQA@gmail.com");
    await page.getByRole('textbox',{ name: "Password" }).fill("JBambale@0112");
    await page.getByRole('button', { name: "Sign In" }).click();
    await page.waitForURL('https://eventhub.rahulshettyacademy.com');
    expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com');

})

test('test01oct26_2', async ({page})=>{

await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.locator('input[value="radio1"]').check();
await page.locator('input[value="radio1"]').fill("I am a hardcore QA");
const DropDown = page.locator('#dropdown-class-example');
await DropDown.selectOption("option3");
await page.locator('#checkBoxOption2').click();



})