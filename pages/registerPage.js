class RegisterPage {
  constructor(page) {
    this.page = page;


    
    // Real 
    this.userIconButton = page.getByLabel('UserMenu').getByTitle('USER');
    this.createAccountButton = page.getByRole('link', { name: 'CREATE NEW ACCOUNT' });

    this.userName = page.locator('input[name="usernameRegisterPage"]');
    this.userEmail = page.locator('input[name="emailRegisterPage"]');
    this.userPassword = page.locator('input[name="passwordRegisterPage"]');
    this.userConfirmPassword = page.locator('input[name="confirm_passwordRegisterPage"]');

    this.registerCheckbox =  page.locator('input[name="i_agree"]');
    this.registerButton = page.getByRole('button', { name: 'REGISTER' });
    this.emailErrorMessage = page.locator('label.animated.invalid:visible');

  }



  // Real

  async clickUserIcon() {
    await this.userIconButton.click();
  }

  async clickCreateAccountButton() {
    await this.createAccountButton.click();
  }

  async latestRegister(userData) {

    try {
      // Wait for page to load
      console.log('⏳ Waiting for register form to load...');
      await this.page.waitForLoadState('networkidle');
      await this.userName.fill(userData.userNameID);
      await this.userEmail.fill(userData.email);
      await this.userPassword.fill(userData.password);
      await this.userConfirmPassword.fill(userData.userPassword);
    }
     catch (error) {
      console.error('Registration Form filling failed:', error.message);
      throw error;
    }
  }

async clickRegisterCheckbox() {
    await this.registerCheckbox.check();
    console.log('Clicked Create Account Button');
  }

async clickRegisterButton() {
    await this.registerButton.click();
    console.log('Clicked Register Button');
  }
async getEmailErrorMessage() {
    return await this.emailErrorMessage.textContent();
  }
//real assertion

  async isRegisterButtonEnabled() {
    return await this.registerButton.isEnabled();
   
  }

  async isRegisterButtonDisabled() {
    return !(await this.registerButton.isEnabled());
  }
   
  async isEmailErrorMessageVisible() {
    return await this.emailErrorMessage.isVisible();
  }




  async getErrorMessage() {
    try {
      return await this.errorMessage.textContent();
    } catch {
      return null;
    }
  }

  async getFieldErrorMessage() {
    try {
      return await this.fieldErrorMessage.textContent();
    } catch {
      return null;
    }
  }

  async isErrorMessageVisible() {
    return await this.errorMessage.isVisible().catch(() => false);
  }

  async getSuccessMessage() {
    try {
      return await this.successMessage.textContent();
    } catch {
      return null;
    }
  }

  async isSuccessMessageVisible() {
    return await this.successMessage.isVisible().catch(() => false);
  }

  async isRegisterFormVisible() {
    return await this.registerForm.isVisible();
  }

  async isRegisterButtonEnabled() {
    return await this.registerButton.isEnabled();
  }

  async isEmailInputFilled(email) {
    const value = await this.emailInput.inputValue();
    return value === email;
  }
}

module.exports = RegisterPage;