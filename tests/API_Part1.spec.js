const { test, expect } = require('@playwright/test');

const loginURL = "https://api.eventhub.rahulshettyacademy.com/api/auth/login";

const validPayload = {
    email: "jagdishQA1@gmail.com",
    password: "JBambale@0112"
};

const invalidPayload = {
    email: "student@example.com",
    password: "secret1123"
};

let token;

test.describe("Login API Tests", () => {

    test("Verify login with valid credentials @regression", async ({ request }) => {

        const response = await request.post(loginURL, {
            data: validPayload
        });

        // Validate Status Code
        expect(response.status()).toBe(200);

        // Get Response Body
        const responseJson = await response.json();

        token = await responseJson.token;
        // Validate Response
        expect(responseJson.token).toBeTruthy();

        console.log("Login API passed successfully");

    });


    test("Verify login with invalid credentials @regression", async ({ request }) => {

        const response = await request.post(loginURL, {
            data: invalidPayload
        });

        // Validate Status Code
        expect(response.status()).toBe(400);

        // Get Response Body
        const responseJson = await response.json();

        console.log("Invalid Login Response:", responseJson);

        // Validate Response
        expect(responseJson.token).toBeUndefined();

    });

    test("Get the currently authenticated user @regression", async ({ request }) => {

        const response = await request.get("https://api.eventhub.rahulshettyacademy.com/api/auth/me",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        expect(response.status()).toBe(200);
        const responseJson = await response.json();
        console.log("Valid Login Response-->", responseJson);


    });

    test("List all events @regression", async ({ request }) => {

        const response = await request.get("https://api.eventhub.rahulshettyacademy.com/api/events",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        )

        expect(response.status()).toBe(200);
        const responseJson = await response.json();

        console.log("The List all event test is passed successfully");
        const list = responseJson.data;

        console.log("Complete API Response:");
        console.log(JSON.stringify(responseJson, null, 2));

        console.log("Events Data:");
        console.log(JSON.stringify(list, null, 2));

        

    })

});