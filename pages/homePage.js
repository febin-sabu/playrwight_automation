class HomePage {
  constructor(page) {
    this.page = page;
    
    // Navigation elements
    this.loginLink = page.locator('a:has-text("Login")');
    this.registerLink = page.locator('a:has-text("Register")');
    
    this.speakerButton = page.locator('#speakersLink');
    this.tabletsButton = page.locator('#tabletsLink:visible')
  }

  // Navigation Methods
  async navigateToHome() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle')
  }

async clickSpeakerButton() {
    await this.speakerButton.click();
  }
async isSpeakerButtonVisible() {
    return await this.speakerButton.isVisible();
}

async clickTabletsButton() {
    await this.tabletsButton.click();
  }
async isTabletsButtonVisible() {
    return await this.tabletsButton.isVisible();
}

  async clickLoginLink() {
    await this.loginLink.click();
    await this.page.waitForNavigation();
  }

  async clickRegisterLink() {
    await this.registerLink.click();
    await this.page.waitForNavigation();
  }


}

module.exports = HomePage;