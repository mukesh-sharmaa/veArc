## 📋 Features

- ✅ **Page Object Model (POM)** - Clean, maintainable test architecture
- ✅ **TypeScript** - Type-safe test automation
- ✅ **Custom JSON Reporter** - Structured test results
- ✅ **Headed/Headless Modes** - Flexible test execution
- ✅ **HTML Reports** - Beautiful test result visualization
- ✅ **Multi-browser Support** - Chromium, Firefox, WebKit
- ✅ **E-commerce Flow** - Complete shopping cart automation
- ✅ **CI/CD Ready** - Production-ready configuration

## 🚀 Setup & Installation

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** or **yarn**

### Step 1: Clone or Navigate to Project

```bash
cd /Users/mukeshsharma/Documents/veArc-UI
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This will install Chromium, Firefox, and WebKit browsers required for testing.

This will install Chromium, Firefox, and WebKit browsers required for testing.

## 🎯 Test Execution

### Run All Tests

**Headless mode (default - no visible browser):**
```bash
npm test
```

**Headed mode (visible browser window):**
```bash
npm run test:headed
```

### Run Specific Test Suite

**E-commerce shopping cart test (headless):**
```bash
npx playwright test tests/shopping-cart.spec.ts
```

**E-commerce shopping cart test (headed):**
```bash
HEADED=true npx playwright test tests/shopping-cart.spec.ts
```

**Run on specific browser:**
```bash
npx playwright test tests/shopping-cart.spec.ts --project=chromium
npx playwright test tests/shopping-cart.spec.ts --project=firefox
npx playwright test tests/shopping-cart.spec.ts --project=webkit
```

### Debug Mode

**Interactive debugging with Playwright Inspector:**
```bash
npm run test:debug
```

**Debug specific test:**
```bash
npx playwright test tests/shopping-cart.spec.ts --debug
```

### UI Mode (Interactive Test Runner)

```bash
npm run test:ui
```

### View Test Reports

**HTML Report (opens in browser):**
```bash
npm run report
```

**JSON Report (view in terminal):**
```bash
cat test-results/test-results.json
```

**JSON Report (formatted with jq):**
```bash
cat test-results/test-results.json | jq
```

## 📋 Available npm Scripts

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests in headless mode |
| `npm run test:headed` | Run tests with visible browser |
| `npm run test:headless` | Explicitly run in headless mode |
| `npm run test:debug` | Run tests in debug mode with Inspector |
| `npm run test:ui` | Open interactive UI test runner |
| `npm run report` | Open HTML test report |
| `npm run codegen` | Launch code generator tool |

## 🏗️ Project Structure

```
veArc-UI/
├── tests/
│   ├── pages/                      # Page Object Model classes
│   │   ├── login-page.ts          # Login functionality
│   │   ├── products-page.ts       # Product browsing & cart
│   │   ├── cart-page.ts           # Shopping cart management
│   │   └── checkout-page.ts       # Checkout process
│   ├── fixtures/
│   │   └── test-data.ts           # Test data & configurations
│   ├── shopping-cart.spec.ts      # E-commerce test suite
│   └── example.spec.ts            # Sample test
├── reporters/
│   └── json-reporter.ts           # Custom JSON reporter
├── test-results/                  # Test execution results
│   └── test-results.json          # JSON test report
├── playwright-report/             # HTML reports
├── playwright.config.ts           # Playwright configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies & scripts
```

└── package.json                   # Dependencies & scripts
```

## 🧪 E-Commerce Test Suite

### Test Scenario

The `shopping-cart.spec.ts` automates a complete e-commerce flow:

1. **Login** - User authentication with valid credentials
2. **Add Products** - Add two books to shopping cart
3. **Verify Cart** - Validate cart count and product details
4. **Checkout** - Complete purchase with billing information
5. **Confirmation** - Assert successful order placement

### Page Object Model Architecture

**LoginPage** - Handles user authentication
- Methods: `goto()`, `clickLoginLink()`, `login()`, `isLoggedIn()`

**ProductsPage** - Manages product browsing and cart addition
- Methods: `navigateToBooksCategory()`, `addBooksToCart()`, `getCartQuantity()`

**CartPage** - Shopping cart operations
- Methods: `getCartItems()`, `verifyProductInCart()`, `proceedToCheckout()`, `emptyEntireCart()`

**CheckoutPage** - Completes purchase flow
- Methods: `completeCheckout()`, `getSuccessMessage()`, `getOrderNumber()`

## 🔧 Configuration

### Environment Variables

| Variable | Values | Description |
|----------|--------|-------------|
| `HEADED` | `true` / `false` | Run tests with visible browser |
| `CI` | `true` / `false` | Enable CI-specific settings (retries, single worker) |

**Examples:**
```bash
# Run in headed mode
HEADED=true npx playwright test

# Run with CI configuration
CI=true npx playwright test
```

CI=true npx playwright test
```

### Playwright Config (`playwright.config.ts`)

Key configurations:
- **Test Directory:** `./tests`
- **Reporters:** HTML, Custom JSON, List
- **Headed/Headless:** Controlled via `HEADED` environment variable
- **Browsers:** Chromium, Firefox, WebKit
- **Parallel Execution:** Enabled (fully parallel)
- **Retries:** 2 on CI, 0 locally
- **Workers:** 1 on CI, unlimited locally
- **Trace:** Captured on first retry

### TypeScript Config (`tsconfig.json`)

- **Target:** ES2020
- **Module:** CommonJS
- **Strict Mode:** Enabled
- **Types:** Node, @playwright/test

## 📊 Custom JSON Reporter

The custom reporter generates structured JSON output at `test-results/test-results.json` with:

- Test suite information
- Individual test results with status, duration, and errors
- Overall statistics (passed, failed, skipped, flaky)
- Timing information
- Configuration details

### JSON Report Structure

```json
{
  "config": {
    "workers": 1,
    "retries": 0,
    "timeout": 30000
  },
  "suites": [
    {
      "title": "Suite Name",
      "file": "path/to/test.spec.ts",
      "tests": [
        {
          "title": "Test Name",
          "status": "passed",
          "duration": 1234,
          "retries": 0,
          "startTime": "2025-11-12T...",
          "endTime": "2025-11-12T..."
        }
      ]
    }
  ],
  "stats": {
    "total": 10,
    "passed": 8,
    "failed": 2,
    "skipped": 0,
    "flaky": 0,
    "duration": 12345
  }
}
```

## 🔧 Environment Variables

- `HEADED=true` - Run tests in headed mode (visible browser)
- `CI=true` - Enable CI-specific configurations (retries, single worker)

## 📝 Writing Tests

Tests are written in TypeScript using Playwright's test framework:

```typescript
import { test, expect } from '@playwright/test';

test('example test', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example/);
});
```

### Using Page Objects

```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/login-page';

test('user login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await loginPage.goto();
  await loginPage.clickLoginLink();
  await loginPage.login('user@test.com', 'password');
  
  const isLoggedIn = await loginPage.isLoggedIn();
  expect(isLoggedIn, 'User should be logged in').toBe(true);
});
```

## 🐛 Debugging & Troubleshooting

### Common Issues

**1. Tests failing randomly:**
```bash
# Increase timeout or run with headed mode to observe
HEADED=true npx playwright test tests/shopping-cart.spec.ts
```

**2. Browser not installed:**
```bash
# Reinstall browsers
npx playwright install
```

**3. View test trace:**
```bash
# After a test failure, traces are saved in test-results/
npx playwright show-trace test-results/.../trace.zip
```

### Debug Tips

1. **Run in headed mode** to see what's happening
2. **Use `page.pause()`** to pause execution
3. **Add `--debug` flag** for step-by-step execution
4. **Check screenshots** in `test-results/` after failures
5. **Review JSON report** for detailed timing and error info

## 📈 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - name: Install dependencies
        run: npm ci
      - name: Install Playwright Browsers
        run: npx playwright install --with-deps
      - name: Run Playwright tests
        run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## 🎯 Best Practices

1. **Use Page Object Model** - Separate page logic from test logic
2. **Meaningful Assertions** - Add descriptive messages to all assertions
3. **Proper Waits** - Use `waitForLoadState`, `waitFor` instead of hard waits
4. **Clean Test Data** - Centralize test data in fixtures
5. **Run Locally First** - Test before pushing to CI
6. **Review Reports** - Check JSON and HTML reports for insights
7. **Headed Mode for Debug** - Use visible browser when debugging
8. **Type Safety** - Leverage TypeScript for better code quality

## 📚 Additional Resources

- **[Playwright Documentation](https://playwright.dev)** - Official Playwright docs
- **[TypeScript Documentation](https://www.typescriptlang.org)** - TypeScript reference
- **[Playwright Reporter API](https://playwright.dev/docs/test-reporters)** - Custom reporters
- **[E-COMMERCE_TEST_GUIDE.md](./E-COMMERCE_TEST_GUIDE.md)** - Detailed test implementation guide
- **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** - Test execution commands reference

## 🤝 Contributing

1. Follow Page Object Model patterns
2. Add meaningful assertions with error messages
3. Write clean, reusable methods
4. Test in both headed and headless modes
5. Ensure all tests pass locally
6. Update documentation as needed

## 📞 Support

For issues or questions:
- Review test execution logs
- Check JSON report for detailed errors
- Run tests in headed mode for visual debugging
- Examine screenshots in `test-results/` folder

---

**Project maintained by:** Mukesh Sharma  
**Last Updated:** November 12, 2025
