class ProductPage {
  constructor(page) {
    this.page = page;

    this.firstProduct = page.locator("//div[@class='cell categoryRight']//li[2]");
    this.firstProductTitle = page.locator('h1.roboto-regular.ng-binding:visible');
    this.firstProductPrice = page.locator('h2.roboto-thin.ng-binding:visible');
    this.addToCartButton = page.getByRole('button', { name: 'ADD TO CART' });
    this.cartPopup =  page.getByRole('link', { name: 'ShoppingCart' });

  }

 async selectFirstProduct() {
    await this.firstProduct.click();
    await this.page.waitForLoadState('networkidle');
  }
  async isFirstProductVisible() {
    return await this.firstProduct.isVisible();
  }

  async getFirstProductTitle() {
    return await this.firstProductTitle.textContent();
  }

  async getFirstProductPrice() {
    return await this.firstProductPrice.textContent();
  }

  async clickAddToCart() {
    await this.addToCartButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async hoverCartPopup() { 
    await this.cartPopup.hover();
    await this.page.waitForLoadState('networkidle');
  }

  async isCartPopupVisible() {
    return await this.cartPopup.isVisible();
  }   

  async clickCartPopup() {
    await this.cartPopup.click();
    await this.page.waitForLoadState('networkidle');
  }

}

module.exports = ProductPage;