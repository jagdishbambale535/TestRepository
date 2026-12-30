const {test,expect}=require('@playwright/test');
let webContext;

test("storgaeTest2 @regression",async ({browser})=>{
        
    const userName = "jagdishQA1@gmail.com";
    const password = "JBambale@0112";
    const BASE_URL = "https://eventhub.rahulshettyacademy.com";

    const context = await browser.newContext();
   const page =  await context.newPage();
    await page.goto(BASE_URL);
    await page.getByPlaceholder('you@email.com').fill(userName);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In'}).click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
    await page.getByText('Admin').click();
    await context.storageState({path:'storageState2.json'});

    webContext = await browser.newContext({storageState:'storageState2.json'})

});

test("testing the storageState @regression",async ()=>{

    const page = await webContext.newPage();
    

    await page.goto("https://eventhub.rahulshettyacademy.com");
    


})