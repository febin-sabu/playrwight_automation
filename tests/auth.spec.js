
const { test, expect } = require('@playwright/test');
const HomePage = require('../pages/homePage');
const LoginPage = require('../pages/loginPage');
const RegisterPage = require('../pages/registerPage');
const TEST_DATA = require('../utils/testData');


test.describe('🔐 Authentication Tests', () => {
  let homePage;
  let loginPage;
  let registerPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    
    await homePage.navigateToHome();
    console.log('Test setup complete - navigated to home');
  });

  test('TC-001: User Registration with Valid Data', async ({ page }) => {
    console.log('Starting Test: User Registration');

    await registerPage.clickUserIcon();
    await registerPage.clickCreateAccountButton();
    await registerPage.page.waitForLoadState('networkidle');
    await page.waitForURL(/register/);
    await expect(page).toHaveURL(/register/);
    // await page.waitForTimeout(10000);
    console.log('Navigated to Registration Page');
    // Validate email format before registration
   const testEmail = TEST_DATA.validUser.email;
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValidEmailFormat = emailRegex.test(testEmail);
  console.log(`Email format validation for "${testEmail}": ${isValidEmailFormat}`);
  expect(isValidEmailFormat).toBeTruthy();
    await registerPage.latestRegister({
        userNameID: TEST_DATA.validUser.userNameID,
        email: TEST_DATA.validUser.email,
        password: TEST_DATA.validUser.password,
        userPassword: TEST_DATA.validUser.userPassword,
  
    });
    await registerPage.clickRegisterCheckbox();
    await registerPage.isRegisterButtonEnabled();
    console.log('Checked if Register Button is Enabled');
    await registerPage.clickRegisterButton();
    await page.waitForURL('https://www.advantageonlineshopping.com/#/');
    await expect(page).toHaveURL('https://www.advantageonlineshopping.com/#/');
    console.log('Registration completed and navigated to Home Page');
    const profileName = await loginPage.getUserProfileName();
    console.log(`Registered User Profile Name: ${profileName}`);
    expect(profileName.trim()).toBe(TEST_DATA.validUser.userNameID);
  });

  test('TC-002: Valid User Login', async ({ page }) => {
    console.log('🧪 Starting Test: Valid Login');
  
    await registerPage.clickUserIcon();
    // Perform login with valid credentials
    await loginPage.latestLogin(
      TEST_DATA.validUser.userName,
      TEST_DATA.validUser.password
    );
    const profileName = await loginPage.getUserProfileName();
    console.log(`Logged User Profile Name: ${profileName}`);
    expect(profileName.trim()).toBe(TEST_DATA.validUser.userName);
  });

  test('TC-005: Invalid Login - Wrong Password', async ({ page }) => {
    console.log('🧪 Starting Test: Invalid Login with Wrong Password');
    
     await registerPage.clickUserIcon();
    // Perform login with valid credentials
    await loginPage.latestLogin(
      TEST_DATA.validUser.userName,
      TEST_DATA.invalidUser
    );

    // Verify error message is displayed
    const errorMessage = await loginPage.getSignInErrorMessage(); 
    console.log(`❌ Error message displayed: ${errorMessage}`);
    expect(errorMessage).toContain(TEST_DATA.errorMessages.invalidLogin);

  });



  test('TC-008: Registration with Invalid Email Format', async ({ page }) => {
    console.log('🧪 Starting Test: Registration with Invalid Email');
    
    await registerPage.clickUserIcon();
    await registerPage.clickCreateAccountButton();
    await registerPage.page.waitForLoadState('networkidle');
    await page.waitForURL(/register/);
    await expect(page).toHaveURL(/register/);
    // await page.waitForTimeout(10000);
    console.log('Navigated to Registration Page');
    const invalidEmail = TEST_DATA.invalidEmaiL;
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   const isInvalidEmailFormat = !emailRegex.test(invalidEmail);
   console.log(`Email format validation for "${invalidEmail}": Failed (as expected) - ${isInvalidEmailFormat}`);
   expect(isInvalidEmailFormat).toBeTruthy();
    await registerPage.latestRegister({
        userNameID: TEST_DATA.validUser.userNameID,
        email: TEST_DATA.invalidEmaiL,
        password: TEST_DATA.validUser.password,
        userPassword: TEST_DATA.validUser.userPassword,
  
    });
    await registerPage.isEmailErrorMessageVisible();
    console.log('Checked if Email Error Message is Visible');
    const emailErrorMsg = await registerPage.getEmailErrorMessage();
    console.log(`Email Error Message: ${emailErrorMsg}`);
    expect(emailErrorMsg).toContain(TEST_DATA.errorMessages.invalidEmail);
    await registerPage.isRegisterButtonDisabled();
    console.log('Checked if Register Button is Disabled');
  
  });

//     console.log('🧪 Starting Test: Registration with Password Mismatch');
    
//     // Navigate to register
//     await homePage.clickRegisterLink();
    
//     // Fill form with mismatched passwords
//     const uniqueEmail = `testuser_${Date.now()}@automation.com`;
//     await registerPage.fillEmail(uniqueEmail);
//     await registerPage.fillPassword(TEST_DATA.validUser.password);
//     await registerPage.fillConfirmPassword('DifferentPassword@123');
    
//     // Try to submit
//     await registerPage.clickRegisterButton();
    
//     // Verify error
//     await page.waitForTimeout(500);
//     const hasError = await registerPage.isErrorMessageVisible();
//     console.log(`❌ Password mismatch error: ${hasError}`);
//     expect(hasError).toBeTruthy();
//   });

//   test('TC-010: Navigation from Login to Register Page', async ({ page }) => {
//     console.log('🧪 Starting Test: Navigation from Login to Register');
    
//     // Navigate to login
//     await homePage.clickLoginLink();
    
//     // Click register link from login page
//     await loginPage.clickRegisterLink();
    
//     // Verify register form is visible
//     const isRegisterFormVisible = await registerPage.isRegisterFormVisible();
//     console.log(`✅ Register form visible: ${isRegisterFormVisible}`);
//     expect(isRegisterFormVisible).toBeTruthy();
//   });
});