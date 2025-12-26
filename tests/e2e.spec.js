
const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/homePage');
const LoginPage = require('../pages/loginPage');
const RegisterPage = require('../pages/registerPage');
const ProductPage = require('../pages/productPage');
const ShoppingCartPage = require('../pages/shopCartPage');
const OrderPaymentPage = require('../pages/orderPaymentPage');
const TEST_DATA = require('../utils/testData');
const { get } = require('node:http');

test.describe('E2E Tests', () => {
  let homePage;
  let loginPage;
  let registerPage;
  let productPage;
  let shoppingCartPage;
  let orderPaymentPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    productPage = new ProductPage(page);
    shoppingCartPage = new ShoppingCartPage(page);
    orderPaymentPage = new OrderPaymentPage(page);
    
    await homePage.navigateToHome();
    console.log('Test setup complete - navigated to home');
  });

  test('TC-003:Create an order as a guest user and login during checkout and buy a product', async ({ page }) => {
    console.log('Starting Test: User Registration');
    await homePage.isSpeakerButtonVisible();
    console.log('Speaker Button is Visible');
    await homePage.clickSpeakerButton();
    console.log('Clicked on Speaker Button');
    await productPage.isFirstProductVisible();
    console.log('First Product is Visible');
    await productPage.selectFirstProduct();
    console.log('Selected the First Product');
    const productTitle = await productPage.getFirstProductTitle();
    console.log(`Product Title: ${productTitle}`);
   const productPriceRaw = await productPage.getFirstProductPrice();
  console.log(`Product Price Raw: ${productPriceRaw}`);
 // Extract the dollar amount (e.g. "$129.00") and remove any extra text like "SOLD OUT"
 const priceMatch = productPriceRaw && productPriceRaw.match(/\$\s*\d{1,3}(?:[,\d{3}])*(?:\.\d{2})?/);
 const productPrice = priceMatch ? priceMatch[0].replace(/\s+/g, '') : (productPriceRaw || '').split('\n')[0].trim();
 console.log(`Product Price: ${productPrice}`);
    await productPage.clickAddToCart();
    console.log('Clicked Add to Cart Button');
    await productPage.hoverCartPopup();
    console.log('Hovered over Cart Popup');
    const isCartVisible = await productPage.isCartPopupVisible();
    console.log(`Is Cart Popup Visible: ${isCartVisible}`);
    expect(isCartVisible).toBeTruthy();
    await productPage.clickCartPopup();
    console.log('Clicked on Cart Popup');
    await page.waitForLoadState('networkidle'); 
    await shoppingCartPage.getTotalPrice();
    const totalPrice = await shoppingCartPage.getTotalPrice();
    console.log(`Total Price in Cart: ${totalPrice}`);
    expect(totalPrice).toContain(productPrice);
    await shoppingCartPage.clickCheckout();
    console.log('Clicked Checkout Button');
    await page.waitForLoadState('networkidle'); 
    await orderPaymentPage.isLoginFormVisible();
    console.log('Login Form is Visible on Order Payment Page');
    await orderPaymentPage.userLogin(TEST_DATA.validUser.userName, TEST_DATA.validUser.password);
    console.log('Entered Username in Order Payment Page');
    await orderPaymentPage.clickLoginButton();
    console.log('Clicked Login Button on Order Payment Page');
    await page.waitForLoadState('networkidle'); 
    const shippingInfo = await orderPaymentPage.getUserShippingInfo();
    console.log(`User Shipping Info: ${shippingInfo}`);
    expect(shippingInfo).toContain(TEST_DATA.validUser.userName);
    const shipmentTotalPrice = await orderPaymentPage.getShipmentTotalPrice();
    console.log(`Shipment Total Price: ${shipmentTotalPrice}`);
    // expect(shipmentTotalPrice).toContain(productPrice);
    await orderPaymentPage.clickOrderNextButton();  
    await page.waitForLoadState('networkidle');
    await orderPaymentPage.selectSafePaymentOption();
    console.log('Selected Safe Payment Option');
    await orderPaymentPage.enterSafePayCredentials(TEST_DATA.validUser.safePayUsername, TEST_DATA.validUser.safePayPassword);
    console.log('Entered Safe Pay Credentials');
    await orderPaymentPage.clickPayNowButton();
    console.log('Clicked Pay Now Button');
    await page.waitForLoadState('networkidle'); 
    console.log('Order placed successfully, Test Completed');
    await orderPaymentPage.getOrderConfirmationMessage();
    const orderConfirmationMessage = await orderPaymentPage.getOrderConfirmationMessage();
    console.log(`Order Confirmation Message: ${orderConfirmationMessage}`);
    expect(orderConfirmationMessage).toContain('Thank you for buying with Advantage');    
    const trackingNumber = await orderPaymentPage.getTrackingNumber();
    console.log(`Tracking Number: ${trackingNumber}`);
    expect(trackingNumber).toBeDefined();
    const orderNumber = await orderPaymentPage.getOrderNumber();
    console.log(`Order Number: ${orderNumber}`);
    expect(orderNumber).toBeDefined();

  });

    test('TC-004:Create an order as a logged in user and buy product', async ({ page }) => {
    await registerPage.clickUserIcon();
    // Perform login with valid credentials
    await loginPage.latestLogin(
      TEST_DATA.validUser.userName,
      TEST_DATA.validUser.password
    );
    const profileName = await loginPage.getUserProfileName();
    console.log(`Logged User Profile Name: ${profileName}`);
    expect(profileName.trim()).toBe(TEST_DATA.validUser.userName);
    await homePage.isTabletsButtonVisible();
    console.log('Tablets Button is Visible');
    await homePage.clickTabletsButton();
    console.log('Clicked on Tablets Button');
    await productPage.isFirstProductVisible();
    console.log('First Product is Visible');
    await productPage.selectFirstProduct();
    console.log('Selected the First Product');
    const productTitle = await productPage.getFirstProductTitle();
    console.log(`Product Title: ${productTitle}`);
   const productPriceRaw = await productPage.getFirstProductPrice();
   console.log(`Product Price Raw: ${productPriceRaw}`);
 // Extract the dollar amount (e.g. "$129.00") and remove any extra text like "SOLD OUT"
  const priceMatch = productPriceRaw && productPriceRaw.match(/\$\s*\d{1,3}(?:[,\d{3}])*(?:\.\d{2})?/);
  const productPrice = priceMatch ? priceMatch[0].replace(/\s+/g, '') : (productPriceRaw || '').split('\n')[0].trim();
  console.log(`Product Price: ${productPrice}`);
   await productPage.clickAddToCart();
    console.log('Clicked Add to Cart Button');
    await productPage.hoverCartPopup();
    console.log('Hovered over Cart Popup');
    const isCartVisible = await productPage.isCartPopupVisible();
    console.log(`Is Cart Popup Visible: ${isCartVisible}`);
    expect(isCartVisible).toBeTruthy();
    await productPage.clickCartPopup();
    console.log('Clicked on Cart Popup');
    await page.waitForLoadState('networkidle'); 
    await shoppingCartPage.getTotalPrice();
    const totalPrice = await shoppingCartPage.getTotalPrice();
    console.log(`Total Price in Cart: ${totalPrice}`);
    // expect(totalPrice).toContain(productPrice);
    await shoppingCartPage.clickCheckout();
    console.log('Clicked Checkout Button');
    await page.waitForLoadState('networkidle'); 
     const shipmentTotalPrice = await orderPaymentPage.getShipmentTotalPrice();
    console.log(`Shipment Total Price: ${shipmentTotalPrice}`);
    // expect(shipmentTotalPrice).toContain(productPrice);
    await orderPaymentPage.clickOrderNextButton();  
    await page.waitForLoadState('networkidle');
    await orderPaymentPage.selectCardPaymentOption();
    console.log('Selected Card Payment Option');
    await orderPaymentPage.clickEditCardDetails();
    console.log('Clicked Edit Card Details');
    await orderPaymentPage.enterCardDetails(TEST_DATA.cardDetails.cardNumber, TEST_DATA.cardDetails.cvv, TEST_DATA.cardDetails.expiryMonth, TEST_DATA.cardDetails.expiryYear, TEST_DATA.cardDetails.cardholderName);
    console.log('Entered Card Details');
      await orderPaymentPage.clickCardPayNowButton();
    console.log('Clicked Pay Now Button');
    await page.waitForLoadState('networkidle'); 
    console.log('Order placed successfully, Test Completed');
    await orderPaymentPage.getOrderConfirmationMessage();
    const orderConfirmationMessage = await orderPaymentPage.getOrderConfirmationMessage();
    console.log(`Order Confirmation Message: ${orderConfirmationMessage}`);
    expect(orderConfirmationMessage).toContain('Thank you for buying with Advantage');    
    const trackingNumber = await orderPaymentPage.getTrackingNumber();
    console.log(`Tracking Number: ${trackingNumber}`);
    expect(trackingNumber).toBeDefined();
    const orderNumber = await orderPaymentPage.getOrderNumber();
    console.log(`Order Number: ${orderNumber}`);
    expect(orderNumber).toBeDefined();

  });
 
});