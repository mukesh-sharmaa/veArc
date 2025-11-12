import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login-page';
import { ProductsPage } from './pages/products-page';
import { CartPage } from './pages/cart-page';
import { CheckoutPage } from './pages/checkout-page';
import { testData } from './fixtures/test-data';

test.describe('E-commerce Shopping Cart Flow', () => {
  
  test('User should be able to login, add products, verify cart, and complete checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.clickLoginLink();
    await loginPage.login(testData.user.email, testData.user.password);
    const isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);

    await cartPage.emptyEntireCart();
    
    await productsPage.navigateToBooksCategory();
    await productsPage.addBooksToCart();
    const cartQuantity = await productsPage.getCartQuantity();
    expect(cartQuantity, 'Cart should contain 2 items').toBe(2);
    await productsPage.goToCart();

    const itemsCount = await cartPage.getCartItemsCount();
    expect(itemsCount).toBe(testData.expectedCart.totalItems);
    const badgeQuantity = await cartPage.getCartQuantityFromBadge();
    expect(badgeQuantity).toBe(2); 
    const cartItems = await cartPage.getCartItems();
    expect(cartItems.length).toBe(2);
    await cartPage.termsAndCondition();
    await cartPage.proceedToCheckout();    

    await checkoutPage.completeCheckout();
    const isSuccessful = await checkoutPage.isOrderSuccessful();
    expect(isSuccessful).toBe(true);
  });
});
