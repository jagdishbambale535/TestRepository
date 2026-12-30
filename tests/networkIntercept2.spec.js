const { test, expect } = require('@playwright/test');
const { LoginAPI } = require('../PageObjects/LoginAPI');

test('Login to the client application through the API @regression', async ({ request }) => {
    const loginApi = new LoginAPI(request);
    const loginResponse = await loginApi.login(
        'jagdishbambale143@gmail.com',
        'JBambale@0112'
    );

    expect(loginResponse.ok()).toBeTruthy();

    const loginData = await loginResponse.json();
    expect(loginData.message).toBe('Login Successfully');
    expect(loginData.token).toBeTruthy();
});
