const {test, expect} = require('@playwright/test');

test('assignmnet1', async ({page})=>
{

    const myweb = "https://eventhub.rahulshettyacademy.com/login";
    const email = "jagdishQA@gmail.com";
    const pass = "JBambale@0112";

    await page.goto(myweb);
    await page.getByPlaceholder('you@email.com').fill(email);
    await page.getByLabel('password').fill(pass);
    await page.locator('#login-btn').click();
const logintext = await page.locator('div h1').textContent();
await expect(page.locator('div h1')).toBeVisible();
await expect(page.locator('div h1')).toHaveText(logintext);
console.log(logintext);

await page.getByRole('button', { name: 'Admin' }).click();
  await page.getByRole('navigation').getByRole('link', { name: 'Manage Events' }).click();

    const eventname = "Jagdish diwali festival";
    
     await page.locator('#event-title-input').fill(eventname);
     await page.locator('#admin-event-form textarea').fill("this is test event...");
     await page.getByLabel('City').fill("Pune");
     await page.getByLabel('Venue').fill("this is an test venue..");

     await page.getByLabel('Event Date & Time').fill('2026-10-19T10:30');
     await page.getByLabel('Price ($)').fill("255");
     await page.getByLabel('total seats').fill("2");
     await page.locator('#add-event-btn').click();

     await page.locator('#nav-events').click();
    // 1️⃣ Get all event cards
const cards = page.locator('[data-testid="event-card"]');

await expect(cards.first()).toBeVisible();

const eventTitle = "Jagdish diwali festival";
const matchedCard = cards.filter({ hasText: eventTitle });

await expect(matchedCard).toBeVisible({ timeout: 5000 });


// Locate the element inside the card that contains the word "seat"
const seatText = await matchedCard.locator(':text("seat")').innerText();
const seatsBeforeBooking = parseInt(seatText.match(/\d+/)[0], 10);
console.log("Seats before booking:", seatsBeforeBooking);
await matchedCard.locator('[data-testid="book-now-btn"]').click();
await expect(page.locator('#ticket-count')).toHaveText("1");
await page.getByLabel('Full Name').fill("James bond");
await page.locator('#customer-email').fill("abc@gmail.com");
await page.getByPlaceholder('+91 98765 43210').fill("8995263589");
await page.locator('#confirm-booking').click();
await expect(page.locator('.booking-ref')).toBeVisible();
const bookingref = await page.locator('.booking-ref').textContent();
console.log(bookingref);
await page.locator("button:has-text('View My Bookings')").click();
await expect(page).toHaveURL("https://eventhub.rahulshettyacademy.com/bookings");
await page.locator('#booking-card').first().waitFor();
const allcards = await page.locator('#booking-card').allTextContents();
await expect(allcards.first()).toBeVisible();
console.log(allcards);

await page.pause();

});