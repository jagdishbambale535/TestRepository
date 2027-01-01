const {test,expect} = require('@playwright/test');
const {customtest} = require('../utils/eventHubFixture3');

customtest("this is eventhubfuxture3 @regression",async ({loginPage})=>{
    await loginPage.goto("https://eventhub.rahulshettyacademy.com");
})