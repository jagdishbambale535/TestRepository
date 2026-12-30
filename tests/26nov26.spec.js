const { test, expect, request } = require('@playwright/test');

const loginPayload = {
    email: 'jagdishQA@gmail.com',
    password: 'JBambale@0112'
};

let token;

test.beforeAll(async () => {

    const apiContext = await request.newContext();

    const loginResponse = await apiContext.post(
        'https://api.eventhub.rahulshettyacademy.com/api/auth/login',
        {
            data: loginPayload
        }
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginResponseJson = await loginResponse.json();

    token = loginResponseJson.token;

    console.log('Token:', token);
});

test('Get Events API @regression', async ({ request }) => {

    const response = await request.get(
        'https://api.eventhub.rahulshettyacademy.com/api/events?category=Conference&city=Bangalore&search=summit&page=1&limit=10',
        {
            headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/json'
            }
        }
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    console.log(JSON.stringify(responseBody, null, 2));
});