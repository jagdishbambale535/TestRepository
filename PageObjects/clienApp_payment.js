const {test,expect} = require('@playwright/test');
const username = "jagdishbambale143@gmail.com";
const password = "JBambale@0112"
   const productName = 'ZARA COAT 3';
class paymentPage
{
    constructor(page)
    {
        this.page = page;
        this.cardDetails = page.locator("input[type*='text']");
        this.applyCoupn =  page.locator('[type="submit"]');
        this.coupenText = page.locator('text=* Coupon Applied');
        this.userEmail = page.locator('.user__name [style*="color"]');
        this.country = page.locator('[placeholder="Select Country"]');
        this.placeOrder  = page.locator('.action__submit');
        this.dropedown = page.locator('.ta-results');
    }

    async selectCardPlaceOrder(page)
    {
        await this.cardDetails.nth(1).fill("256");
            await this.cardDetails.nth(2).fill("Test Card");
            await this.cardDetails.nth(3).fill("rahulshettyacademy");
            await this.applyCoupn.click();
            console.log(await this.coupenText.textContent());
            expect( this.coupenText).toContainText("* Coupon Applied");
            // await page.pause();
            const Loggedmail = await this.userEmail.textContent();
            console.log(Loggedmail);
            expect(this.userEmail).toHaveText(username);

            await this.country.pressSequentially("ind", { delay:150 });


           await this.dropedown.waitFor();

           const optionsCount = await this.dropedown.locator("button").count();

           for(let i = 0 ; i< optionsCount; ++i)
            {
                const text = await this.dropedown.locator("button").nth(i).textContent();
                if(  text===" India")
                {
                    await this.dropedown.locator("button").nth(i).click();
                    break;
                }

           }
           await this.placeOrder.click();
    }
}
module.exports= {paymentPage};