const { test, expect } = require('@playwright/test');

/**
 * Base fixture with common setup/teardown
 * Provides initialized page objects for all tests
 */

const baseFixture = test.extend({
  // You can extend with custom fixtures here
  // Example: database fixtures, API fixtures, etc.
});

/**
 * Test helper: Login user
 */
async function loginUser(page, email, password) {
  const LoginPage = require('../pages/loginPage');
  const loginPage = new LoginPage(page);
  
  await page.goto('/');
  const homePage = require('../pages/homePage');
  const homePageObj = new homePage(page);
  
  await homePageObj.clickLoginLink();
  await loginPage.login(email, password);
  
  return loginPage;
}

/**
 * Test helper: Register new user
 */
async function registerUser(page, userData) {
  const HomePage = require('../pages/homePage');
  const RegisterPage = require('../pages/registerPage');
  
  const homePage = new HomePage(page);
  const registerPage = new RegisterPage(page);
  
  await page.goto('/');
  await homePage.clickRegisterLink();
  await registerPage.register(userData);
  
  return registerPage;
}

/**
 * Test helper: Add product to cart and checkout
 */
async function addProductAndCheckout(page) {
  const HomePage = require('../pages/homePage');
  const CartPage = require('../pages/CartPage');
  
  const homePage = new HomePage(page);
  const cartPage = new CartPage(page);
  
  await homePage.addProductToCart(0);
  await homePage.clickCartLink();
  
  return cartPage;
}

module.exports = {
  baseFixture,
  loginUser,
  registerUser,
  addProductAndCheckout,
};