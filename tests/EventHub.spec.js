const {test,expect} = require('@playwright/test');

test('Assignment2', async ({page})=>
{

    const userName = "jagdishQA1@gmail.com";
    const password = "JBambale@0112";
    const BASE_URL = "https://eventhub.rahulshettyacademy.com";

    await page.goto(BASE_URL);
    // await page.locator("p a[class*='text-indigo-600']").click();
    // await page.locator('#register-email').fill(userName);
    // await page.getByTestId('register-password').fill(password);
    // await page.getByPlaceholder('Repeat your password').fill(password);
    // await page.getByText('Create Account').click();
    // await page.locator('#logout-btn').click();

    await page.getByPlaceholder('you@email.com').fill(userName);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Sign In'}).click();
    await expect(page.getByRole('link', {name: 'Browse Events →'})).toBeVisible();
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
    await page.getByLabel('Event Date & Time').fill('2026-12-19T10:30');
    await page.getByLabel('Price ($)').fill("50");
    await page.getByLabel('Total Seats').fill("200");
    await page.getByLabel('Image URL (optional)').fill("https://example.com/event-image.jpg");
    await page.locator('#add-event-btn').click();
    await expect(page.getByText('Event created!')).toBeVisible();
    await page.locator('#nav-events').click();
 const allcards =  await page.getByTestId('event-card');
 await expect(allcards.first()).toBeVisible();
 const matchedCard = allcards.filter({hasText: eventTitle});
 await expect(matchedCard).toBeVisible();
await expect(page.getByText('seats available').nth(3)).toBeVisible();
const seats = await page.getByText('seats available').nth(3).textContent();
const seatsBeforeBooking = seats.split(' ')[0];
console.log("Seats before booking:", seatsBeforeBooking);
await matchedCard.getByTestId('book-now-btn').click();
const ticketCount = page.locator('#ticket-count');
await expect(ticketCount).toHaveText("1");
await page.getByLabel('Full Name').fill("Rushi Muni");
await page.getByTestId('customer-email').fill("rushi.muni@example.com");
await page.getByPlaceholder('+91 98765 43210').fill("4562365412");
await page.locator('.confirm-booking-btn').click();
await expect(page.locator('.booking-ref')).toBeVisible();
const bookingRef = (await page.locator('.booking-ref').innerText()).trim();
console.log("Booking Reference:", bookingRef);
await page.getByRole('button', { name: 'View My Bookings'}).click();
expect(page).toHaveURL(BASE_URL + '/bookings');
const bookingCard = page.locator('#booking-card');
await expect(bookingCard.first()).toBeVisible();
const matchingCard = bookingCard.filter({has: page.locator('.booking-ref',{hasText: bookingRef})});
await expect(matchingCard).toBeVisible();
await expect(matchingCard).toContainText(eventTitle);
console.log('okking card for thr event with rf: ${bookingRef}');
await page.goto(`${BASE_URL}/events`);
const eventCards = await page.getByTestId('event-card');
await expect(eventCards.first()).toBeVisible();
const updatedCard = eventCards.filter({hasText: eventTitle}).first();
await expect(updatedCard).toBeVisible();
const seatsAfterBooking = parseInt(await updatedCard.getByText('seat').first().innerText());
console.log(`Seats after booking: ${seatsAfterBooking}`);
expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);


});