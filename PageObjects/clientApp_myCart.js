const { expect } = require('@playwright/test');
class MyCart
{
    constructor(page)
    {
        this.page=page;
        this.cartProducts = page.locator("div li");
        this.myProduct = page.locator("h3:has-text('ZARA COAT 3')");
        this.checkoutButton = page.locator("text=Checkout");
    }

    async cartCheckOut()
    {
            await this.cartProducts.first().waitFor();
            const bool = await this.myProduct.isVisible();
            expect(bool).toBeTruthy();
            await this.checkoutButton.click();
    }
}
module.exports= {MyCart};