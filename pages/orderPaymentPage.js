class OrderPaymentPage {
  constructor(page) {
    this.page = page;
 
    this.loginForm = page.getByText('Already have an account?', { exact: true });
    this.usernameInput = page.locator('[name="usernameInOrderPayment"]');
    this.passwordInput = page.locator('[name="passwordInOrderPayment"]');
    this.loginButton = page.getByRole('button', { name: 'LOGIN' });
    this.userShippingInfo = page.locator('#userDetails').locator('div').nth(0);
    this.shipmentTotalPrice = page.locator('span.roboto-medium.totalValue.ng-binding');
    this.orderNextButton = page.locator('button').filter({ hasText: 'NEXT' }).first()
    this.safePaymentOption = page.locator('[name="safepay"]');
    this.safePayUserInput = page.locator('[name="safepay_username"]');
    this.safePayUserPassword = page.locator('[name="safepay_password"]');
    this.payNowButton = page.locator('#pay_now_btn_SAFEPAY');
    this.orderConfirmationMessage = page.getByText('Thank you for buying with Advantage', { exact: true });
    this.trackingNumber = page.locator('#trackingNumberLabel:visible');
    this.orderNumber = page.locator('#orderNumberLabel:visible');

    this.cardPaymentOption = page.locator('[name="masterCredit"]');
    this.cardNumberInput = page.locator('#creditCard');
    this.cardCVVInput = page.locator('[name="cvv_number"]');
    this.experyDateInput = page.locator('[name="mmListbox"]');
    this.experyMonthInput = page.locator('[name="yyyyListbox"]');
    this.cardHolderNameInput = page.locator('[name="cardholder_name"]');
    this.editCardDetailsButton = page.getByText('Edit', { exact: true });
    this.cardPayNowButton = page.locator('#pay_now_btn_ManualPayment');

    


  }

  async isLoginFormVisible() {
    return await this.loginForm.isVisible();
  }

  async userLogin(username, password) {
    console.log(`🔐 Logging in with username: ${username}`);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  async clickLoginButton() {
    await this.loginButton.isEnabled();
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');  
  }

  async getUserShippingInfo() {
    return await this.userShippingInfo.textContent(); 
  }

  async getShipmentTotalPrice() {
    return await this.shipmentTotalPrice.textContent();
  }

  async clickOrderNextButton() {
    await this.orderNextButton.click();
 
  }

  async selectSafePaymentOption() {
    if (!await this.safePaymentOption.isChecked()) {
      await this.safePaymentOption.check();
    }
  }

  async enterSafePayCredentials(username, password) {
    await this.safePayUserInput.clear();
    await this.safePayUserPassword.clear();
    await this.safePayUserInput.fill(username);
    await this.safePayUserPassword.fill(password);
  }

  async clickPayNowButton() {
    try {
      if(!await this.payNowButton.isEnabled()) {
        throw new Error("Pay Now button is not enabled");
      }else {
      await this.payNowButton.click();
      await this.page.waitForLoadState('networkidle');
      }
    } catch (error) {
      console.error("Error clicking Pay Now button:", error);
    }
  }

  async clickCardPayNowButton() {
      if(!await this.cardPayNowButton.isEnabled()) {    
        throw new Error("Card Pay Now button is not enabled");
      }else {   
      await this.cardPayNowButton.click();
      await this.page.waitForLoadState('networkidle');
      
    } 
  }

  async getOrderConfirmationMessage() {
    return await this.orderConfirmationMessage.textContent();
  }
  async getTrackingNumber() {
    return await this.trackingNumber.textContent();
  } 
  async getOrderNumber() {
    return await this.orderNumber.textContent();
  }

  async selectCardPaymentOption() {
    if (!await this.cardPaymentOption.isChecked()) {
      await this.cardPaymentOption.check();
    }
  }

  async clickEditCardDetails() {
    await this.editCardDetailsButton.click();
    await this.page.waitForLoadState('networkidle'); 
   
  }
  async enterCardDetails(cardNumber, cvv, expiryMonth, expiryYear, cardHolderName) {
    await this.cardNumberInput.clear();
    await this.cardCVVInput.clear();
    await this.cardHolderNameInput.clear();
    await this.cardNumberInput.click();
     await this.page.waitForTimeout(2000);
    await this.cardNumberInput.type(cardNumber, { delay: 500 });
    // await this.cardCVVInput.click();
    await this.page.waitForTimeout(3000);
    // await this.cardCVVInput.type(cvv, { delay: 500 });
    await this.cardCVVInput.click();
    await this.page.waitForTimeout(2000);
    await this.cardCVVInput.fill(cvv);
    await this.experyDateInput.selectOption(expiryMonth);
    await this.experyMonthInput.selectOption(expiryYear);
    await this.cardHolderNameInput.fill(cardHolderName);
  }
  

}
module.exports = OrderPaymentPage;