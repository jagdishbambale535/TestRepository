const { test, expect, request } = require('@playwright/test');
const { LoginPage } = require('../PageObjects/clientApp_login_PO');
const { selectProdctAddToCart } = require('../PageObjects/clientApp_addToCart');
const { MyCart } = require('../PageObjects/clientApp_myCart');
const { paymentPage } = require('../PageObjects/clienApp_payment');
const { ThankYouPage } = require('../PageObjects/clientApp_thankupage');
const { OrderHistory } = require('../PageObjects/clienApp_orderHistory');

test('loging ecom @regression', async ({ page }) => {
  const username = "jagdishbambale143@gmail.com";
  const password = "JBambale@0112"
  const productName = 'ZARA COAT 3';
  const products = page.locator(".card-body");
  const loginPage = new LoginPage(page);
  await loginPage.goTo();
  await loginPage.validLogin(username, password);
  const selectprodctaddtocart = new selectProdctAddToCart(page);
  await selectprodctaddtocart.addToCart(productName);
  const mycart = new MyCart(page);
  await mycart.cartCheckOut();
  const paymentpage = new paymentPage(page);
  await paymentpage.selectCardPlaceOrder();
  const thankspage = new ThankYouPage(page)
  const orderId = await thankspage.thanksPageVerifyOrderId();
  const orderHistory = new OrderHistory(page);
  await orderHistory.orderHistoryFindOrder(orderId, username, productName);
});