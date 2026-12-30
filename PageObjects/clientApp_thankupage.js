const {expect} = require('@playwright/test');
class ThankYouPage {
    constructor(page) 
    {
        this.thanksMsg = page.locator('.hero-primary');
        this.thankOrderId = page.locator('.em-spacer-1 .ng-star-inserted');
        this.ordersButton = page.locator("button[routerlink*='myorders']");

    }

    async thanksPageVerifyOrderId() {
        const orderdone = await this.thanksMsg.textContent();
        console.log(orderdone);
        expect(await this.thanksMsg).toHaveText(" Thankyou for the order. ");
        const orderId = await this.thankOrderId.textContent();
        console.log(orderId);
        await this.ordersButton.click();
        return orderId;
    }
}
module.exports={ThankYouPage};