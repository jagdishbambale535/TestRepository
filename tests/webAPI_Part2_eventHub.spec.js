const {test,expect,request} = require('@playwright/test');
//const { json } = require('node:stream/consumers');
const loginPayload = {email: "jagdishQA@gmail.com", password: "JBambale@0112"};
const eventPayload = {title: "Jolly(18/12/26)", description: "This is a test svent to test the API", category: "Conference"
                      ,city: "Pune",description: "This is a test svent to test the API",eventDate: "2026-12-19T17:41:00.000Z"
                      ,price: 512,title: "Jolly(18/12/26)",totalSeats: 500,venue: "Jungle Lawns" };

let eventResponse;
let eventResponsejson;

test.beforeAll(async ()=>
{
   const apiContext = await request.newContext();
   const loginResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",
    {
        data:loginPayload
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    const token = loginResponseJson.token;
    console.log(token);

    //Create the event and store the eventID

     eventResponse = await apiContext.post("https://api.eventhub.rahulshettyacademy.com/api/events",
        {
            data:eventPayload,
        headers:{
            'Authorization': `Bearer ${token}`},
        })

         eventResponsejson = await eventResponse.json();
         console.log("Event Status:", eventResponse.status());
       // console.log("Event Response:", eventResponsejson);
        console.log("Complete Event Response:", JSON.stringify(eventResponsejson, null, 2));


})

test("webAPI_Part2",async ({page})=>
{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
   // Validate Status Code
expect(eventResponse.status()).toBe(200);

// Validate API Success
expect(eventResponsejson.success).toBe(true);

// Validate Event ID
expect(eventResponsejson.data.id).toBeGreaterThan(0);

// Validate Event Details
expect(eventResponsejson.data.title).toBe(eventPayload.title);
expect(eventResponsejson.data.description).toBe(eventPayload.description);
expect(eventResponsejson.data.category).toBe(eventPayload.category);
expect(eventResponsejson.data.venue).toBe(eventPayload.venue);
expect(eventResponsejson.data.city).toBe(eventPayload.city);
expect(eventResponsejson.data.eventDate).toBe(eventPayload.eventDate);

// Validate Price
expect(Number(eventResponsejson.data.price)).toBe(eventPayload.price);

// Validate Seats
expect(eventResponsejson.data.totalSeats).toBe(eventPayload.totalSeats);
expect(eventResponsejson.data.availableSeats).toBe(eventPayload.totalSeats);

// Validate Additional Fields
expect(eventResponsejson.data.imageUrl).toBeNull();
expect(eventResponsejson.data.isStatic).toBe(false);
expect(eventResponsejson.data.userId).toBeGreaterThan(0);

// Validate Timestamps
expect(eventResponsejson.data.createdAt).toBeTruthy();
expect(eventResponsejson.data.updatedAt).toBeTruthy();

// Validate Success Message
expect(eventResponsejson.message).toBe("Event created successfully");

// Store Event ID
const eventID = eventResponsejson.data.id;

console.log("Created Event ID:", eventID);
console.log("All API validations passed successfully!");
})