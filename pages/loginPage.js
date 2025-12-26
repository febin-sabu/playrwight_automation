class LoginPage {
  constructor(page) {
    this.page = page;

    // real
    this.userProfileName = page.locator("//span[@class='hi-user containMiniTitle ng-binding']");
    this.userNameLogin = page.locator('input[name="username"]');
    this.userPasswordLogin = page.locator('input[name="password"]');
    this.rememberMeCheckbox = page.getByRole('checkbox');
    this.signInButton = page.getByRole('button', { name: 'SIGN IN' });
    this.signInErrorMsg = page.locator('#signInResultMessage');
  }

  async getUserProfileName() {  
    return await this.userProfileName.textContent();
}


async latestLogin(email, password) {
    console.log(`🔐 Logging in with email: ${email}`);
    await this.userNameLogin.fill(email);
    await this.userPasswordLogin.fill(password);
    await this.signInButton.click();     
    
    try {
      await this.page.waitForNavigation({ timeout: 10000 });
    } catch (e) {
      console.log('⚠️ No navigation detected, checking for error messages');
    }               
}
  
  async getSignInErrorMessage() {
    return await this.signInErrorMsg.textContent();
  }
  
  async getPageURL() {
    return this.page.url();
  }
}

module.exports = LoginPage;