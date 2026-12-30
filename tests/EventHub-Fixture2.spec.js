const {test} = require('@playwright/test');
const {customEvent} = require('../utils/eventHubFixture2');

customEvent("this is test fixture @regression", async ({eventLogin})=>{

    await eventLogin.goto("https://eventhub.rahulshettyacademy.com");
});