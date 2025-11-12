import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productsGrid: Locator;
  readonly cartLink: Locator;
  readonly cartQuantity: Locator;
  readonly notificationBar: Locator;
  readonly closeNotificationButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsGrid = page.locator('.product-grid');
    this.cartLink = page.locator('#topcartlink');
    this.cartQuantity = page.locator('.cart-qty');
    this.notificationBar = page.locator('#bar-notification');
    this.closeNotificationButton = page.locator('.close');    
  }

  async navigateToBooksCategory() {
    const categoryLink = this.page.locator('ul.top-menu >> a[href="/books"]');
    await categoryLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async addBooksToCart() {
    const book1AddButton = this.page.locator('//div[@data-productid="13"]//input[@value="Add to cart"]');
    await book1AddButton.scrollIntoViewIfNeeded();
    await book1AddButton.click();
    try {
      await this.notificationBar.waitFor({ state: 'visible', timeout: 5000 });
      await this.closeNotificationButton.click();
      await this.notificationBar.waitFor({ state: 'hidden', timeout: 3000 });
    } catch {
      console.log('Notification bar not visible for first product');
    }
    const book2AddButton = this.page.locator('//div[@data-productid="45"]//input[@value="Add to cart"]');
    await book2AddButton.scrollIntoViewIfNeeded();
    await book2AddButton.click();
    try {
      await this.notificationBar.waitFor({ state: 'visible', timeout: 5000 });
      await this.closeNotificationButton.click();
      await this.notificationBar.waitFor({ state: 'hidden', timeout: 3000 });
    } catch {
      console.log('Notification bar not visible for second product');
    }
  }

  async getCartQuantity(): Promise<number> {
    const quantityText = await this.cartQuantity.textContent();
    const match = quantityText?.match(/\d+/);
    return match ? parseInt(match[0]) : 0;
  }

  async goToCart() {
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }
}
