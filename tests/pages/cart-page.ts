import { Page, Locator } from '@playwright/test';

interface CartItem {
  name: string;
  price: string;
  quantity: number;
  total: string;
}

export class CartPage {
  readonly page: Page;
  
  // Locators
  readonly cartTitle: Locator;
  readonly cartItems: Locator;
  readonly productName: Locator;
  readonly productPrice: Locator;
  readonly productQuantity: Locator;
  readonly productTotal: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly removeCheckbox: Locator;
  readonly updateCartButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly cartQuantityBadge: Locator;
  readonly termsOfService: Locator;
  readonly cartLinkBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    this.cartTitle = page.locator('.page-title h1');
    this.cartItems = page.locator('.cart-item-row');
    this.productName = page.locator('.product-name');
    this.productPrice = page.locator('.product-unit-price');
    this.productQuantity = page.locator('.qty-input');
    this.productTotal = page.locator('.product-subtotal');
    this.checkoutButton = page.locator('#checkout');
    this.continueShoppingButton = page.locator('input[name="continueshopping"]');
    this.removeCheckbox = page.locator('input[name="removefromcart"]');
    this.updateCartButton = page.locator('input[name="updatecart"]');
    this.emptyCartMessage = page.locator('.order-summary-content');
    this.cartQuantityBadge = page.locator('.cart-qty');
    this.termsOfService = page.locator('#termsofservice');
    this.cartLinkBadge = page.locator('#topcartlink');
  }



  async getCartItemsCount(): Promise<number> {
    try {
      const items = await this.cartItems.count();
      return items;
    } catch {
      return 0;
    }
  }

  async getCartQuantityFromBadge(): Promise<number> {
    const badgeText = await this.cartQuantityBadge.textContent();
    const match = badgeText?.match(/\((\d+)\)/);
    return match ? parseInt(match[1]) : 0;
  }

  async getCartItems(): Promise<CartItem[]> {
    const itemsCount = await this.getCartItemsCount();
    const items: CartItem[] = [];

    for (let i = 0; i < itemsCount; i++) {
      const row = this.cartItems.nth(i);
      
      const name = await row.locator('.product-name').textContent() || '';
      const price = await row.locator('.product-unit-price').textContent() || '';
      const quantityInput = row.locator('.qty-input');
      const quantity = parseInt(await quantityInput.inputValue()) || 1;
      const total = await row.locator('.product-subtotal').textContent() || '';

      items.push({
        name: name.trim(),
        price: price.trim(),
        quantity,
        total: total.trim()
      });
    }

    return items;
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async termsAndCondition() {
    await this.termsOfService.click();
    await this.page.waitForLoadState('networkidle');
  }

  async emptyEntireCart() {
    const initialQuantity = await this.getCartQuantityFromBadge();
    if (initialQuantity === 0) {
      console.log('Cart is already empty');
      return;
    }
    console.log(`Removing ${initialQuantity} items from cart`);
    await this.cartLinkBadge.click();
    await this.page.waitForLoadState('networkidle');
    const allRemoveCheckboxes = this.page.locator('input[name="removefromcart"]');
    const checkboxCount = await allRemoveCheckboxes.count();

    for (let i = 0; i < checkboxCount; i++) {
      await allRemoveCheckboxes.nth(i).check();
    }
    await this.updateCartButton.click();
    await this.page.waitForLoadState('networkidle');
    const finalQuantity = await this.getCartQuantityFromBadge();
    
    if (finalQuantity === 0) {
      console.log('Cart has been emptied successfully');
    } else {
      console.log(`Warning: Cart still has ${finalQuantity} items`);
    }
  }
}
