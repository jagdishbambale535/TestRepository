class selectProdctAddToCart
{
    constructor(page)
    {
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");
    }

    async addToCart(productName)
    {       await this.products.first().waitFor();
           const titles = await this.products.allTextContents();
           console.log(titles);
           const count = await this.products.count();
           for (let i = 0; i < count; ++i) {
              if (await this.products.nth(i).locator("b").textContent() === productName) {
                 //add to cart
                 await this.products.nth(i).locator("text= Add To Cart").click();
                 break;
              }
           }
            await this.cartButton.click();
    }
}
module.exports= {selectProdctAddToCart};
