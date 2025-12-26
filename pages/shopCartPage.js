class ShoppingCartPage {
  constructor(page) {
    this.page = page;
    this.totalPrice = page.locator('span.roboto-medium.cart-total.ng-binding:visible');
    this.checkoutButton = page.locator('#checkOutButton:visible');

  }

  async getTotalPrice() {
    return await this.totalPrice.textContent();
  }

  async clickCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');  
  }

}

module.exports = ShoppingCartPage;