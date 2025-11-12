# E-commerce Test Suite - Implementation Guide

## 📁 Project Structure

```
tests/
├── pages/                          # Page Object Model
│   ├── login-page.ts              ✅ Login functionality
│   ├── products-page.ts           ✅ Product browsing and cart
│   ├── cart-page.ts               ✅ Shopping cart management
│   └── checkout-page.ts           ✅ Checkout process
├── fixtures/
│   └── test-data.ts               ✅ Centralized test data
└── shopping-cart.spec.ts          ✅ Complete e-commerce flow
```

## 🎯 Test Flow

### Step 1: Login
- Navigate to demo webshop
- Click login link
- Enter credentials (test11nov@test.com / 123456)
- Verify successful login

### Step 2: Add Products
- Add "Computing and Internet" book
- Add "Fiction" book
- Verify cart badge shows 2 items

### Step 3: Verify Cart
- Navigate to shopping cart
- Verify 2 items in cart
- Verify both products are present
- Verify product details

### Step 4: Checkout
- Proceed to checkout
- Fill billing address
- Select shipping method
- Select payment method (Cash on Delivery)
- Confirm order
- Verify success message
- Capture order number

## 🏗️ Page Object Model Details

### LoginPage
**Locators:**
- Email/Password inputs
- Login button
- Logout link
- Account link

**Methods:**
- `goto()` - Navigate to homepage
- `clickLoginLink()` - Go to login page
- `login(email, password)` - Perform login
- `isLoggedIn()` - Check login status

### ProductsPage
**Locators:**
- Products grid
- Add to cart buttons
- Cart quantity badge
- Notification bar

**Methods:**
- `addProductByDirectLink(url)` - Add product via URL
- `addProductToCart(name)` - Add by product name
- `getCartQuantity()` - Get cart count
- `goToCart()` - Navigate to cart

### CartPage
**Locators:**
- Cart items list
- Product names/prices
- Quantity inputs
- Checkout button

**Methods:**
- `getCartItemsCount()` - Count items
- `getCartItems()` - Get all items with details
- `verifyProductInCart(name)` - Check product exists
- `proceedToCheckout()` - Go to checkout

### CheckoutPage
**Locators:**
- Billing address fields
- Shipping/payment options
- Confirm button
- Success message

**Methods:**
- `fillBillingAddress(address)` - Fill address form
- `completeCheckout(address)` - Complete full flow
- `getSuccessMessage()` - Get confirmation
- `getOrderNumber()` - Get order ID

## ✅ Assertions Implemented

All assertions include meaningful error messages:

```typescript
expect(isLoggedIn, 'User should be logged in successfully').toBe(true);
expect(cartQuantity, 'Cart should contain 2 items').toBe(2);
expect(itemsCount, 'Cart should have 2 items').toBe(2);
expect(hasProduct1, 'Cart should contain Computing and Internet').toBe(true);
expect(isSuccessful, 'Order should be completed successfully').toBe(true);
```

## 🎪 Running the Test

**Headless mode:**
```bash
npm test tests/shopping-cart.spec.ts
```

**Headed mode:**
```bash
npm run test:headed tests/shopping-cart.spec.ts
```

**Debug mode:**
```bash
npm run test:debug tests/shopping-cart.spec.ts
```

**Single browser:**
```bash
npx playwright test tests/shopping-cart.spec.ts --project=chromium
```

## 📊 Test Reports

After running tests, view:

**HTML Report:**
```bash
npm run report
```

**JSON Report:**
```bash
cat test-results/test-results.json
```

## 🔧 Key Features

✅ **Page Object Model** - Clean separation of concerns
✅ **Reusable Locators** - All locators in page classes
✅ **Meaningful Assertions** - Descriptive error messages
✅ **Proper Waits** - `waitForLoadState`, `waitFor`
✅ **Test Data Management** - Centralized in fixtures
✅ **Error Handling** - Try-catch for flaky operations
✅ **Test Steps** - Clear organization with `test.step()`
✅ **Console Logging** - Important data logged

## 🎯 Best Practices Followed

1. **POM Architecture** - Each page has its own class
2. **DRY Principle** - Reusable methods
3. **Clear Naming** - Descriptive method and variable names
4. **Type Safety** - TypeScript interfaces for data
5. **Waits Management** - Proper synchronization
6. **Assertions** - Meaningful error messages
7. **Test Organization** - Logical test steps
8. **Data Separation** - Test data in fixtures

## 🐛 Troubleshooting

If tests fail:

1. Run in headed mode to see what's happening
2. Check browser console for errors
3. Verify test data URLs are accessible
4. Check locators haven't changed on the site
5. Review JSON report for detailed failure info

## 📝 Next Steps

To extend this framework:

1. Add more product tests
2. Add negative test scenarios
3. Add data-driven tests
4. Add visual regression tests
5. Integrate with CI/CD pipeline
