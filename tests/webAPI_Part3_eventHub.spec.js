const {test,expect,request} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByPlaceholder('you@email.com').fill("jagdishQA1@gmail.com");
    await page.getByLabel('Password').fill("JBambale@0112");
    await page.getByRole('button', { name: 'Sign In'}).click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
    await page.getByText('Admin').click();
    await context.storageState({path:'storageStateEventHub.json'});
     //webContext = await browser.newContext({storageState:'storageStateEventHub.json'}); 

});

test("addninitScript",async ({browser})=>
{
    const context = await browser.newContext({storageState:'storageStateEventHub.json'});
    const page = await context.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com");
    await page.getByText('Admin').click();
    await page.getByRole('navigation').getByRole('link',{name: 'Manage Events'}).click();
    await expect(page.getByText('+ New Event')).toBeVisible();
    const eventTitle = `Test Event ${Date.now()}`;
    await page.getByTestId('event-title-input').fill(eventTitle);
    await page.getByPlaceholder('Describe the event…').fill("This is a test event created by Playwright automation script.");
    const category = page.locator('#category');
    await category.selectOption('Sports');
    await page.getByLabel('City').fill("pune");
    await page.locator('#venue').fill("This is a test venue for the event.");
    await page.getByLabel('Event Date & Time').fill('2026-12-22T10:30');
    await page.getByLabel('Price ($)').fill("50");
    await page.getByLabel('Total Seats').fill("200");
    await page.getByLabel('Image URL (optional)').fill("https://example.com/event-image.jpg");
    await page.locator('#add-event-btn').click();
    await expect(page.getByText('Event created!')).toBeVisible();
    await page.locator('#nav-events').click();
    await page.pause();

    
})