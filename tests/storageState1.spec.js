const {test,expect,request} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>{
    const newContext = await browser.newContext();
    const page = await newContext.newPage();
        await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder('you@email.com').fill("jagdishQA1@gmail.com");
    await page.getByLabel('Password').fill("JBambale@0112");
    await page.getByRole('button', { name: 'Sign In'}).click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
    await page.getByText('Admin').click();
   await newContext.storageState({path:'storageState1.json'});
   webContext = await browser.newContext({storageState:'storageState1.json'});

})

test("storagetest @regression",async ()=>{

   const page = await webContext.newPage();

   await page.goto("https://eventhub.rahulshettyacademy.com");

})