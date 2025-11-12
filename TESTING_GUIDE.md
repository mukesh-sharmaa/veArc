# Test Scripts Guide

## Available Commands

### Running Tests

1. **Headless Mode (Default)**
   ```bash
   npm test
   # or
   npm run test:headless
   ```
   Runs tests without visible browser window. Best for CI/CD and quick test runs.

2. **Headed Mode**
   ```bash
   npm run test:headed
   ```
   Runs tests with visible browser window. Useful for debugging and watching test execution.

3. **Debug Mode**
   ```bash
   npm run test:debug
   ```
   Opens Playwright Inspector for step-by-step debugging with visible browser.

4. **UI Mode**
   ```bash
   npm run test:ui
   ```
   Opens interactive UI for running and debugging tests.

### Viewing Reports

1. **HTML Report**
   ```bash
   npm run report
   ```
   Opens the HTML report in your browser.

2. **JSON Report**
   Located at: `test-results/test-results.json`
   
   View with:
   ```bash
   cat test-results/test-results.json | jq
   ```

### Additional Commands

1. **Code Generation**
   ```bash
   npm run codegen
   ```
   Launches Playwright Codegen tool to record user interactions and generate test code.

## Examples

### Run specific test file
```bash
npx playwright test tests/example.spec.ts
```

### Run tests in headed mode on specific browser
```bash
HEADED=true npx playwright test --project=chromium
```

### Run with trace
```bash
npx playwright test --trace on
```

### Show trace viewer
```bash
npx playwright show-trace test-results/.../trace.zip
```

## Environment Variables

- `HEADED=true` - Run in headed mode
- `CI=true` - Enable CI configuration (retries, single worker)
