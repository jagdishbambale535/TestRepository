const { test, chromium } = require('@playwright/test');

test("this is then @regression",  ({browser})=>{
chromium.launch().then(browser => {
    return browser.newPage().then(page => {
        return page.goto('https://www.youtube.com/')
            .then(() => page.title())
            .then(title => {
                console.log(title);
                return browser.close();
            });
    });
})

})