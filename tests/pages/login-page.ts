import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly logoutLink: Locator;
  readonly errorMessage: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.locator('a.ico-login');
    this.emailInput = page.locator('#Email');
    this.passwordInput = page.locator('#Password');
    this.loginButton = page.locator('input[value="Log in"]');
    this.logoutLink = page.locator('a.ico-logout');
    this.errorMessage = page.locator('.validation-summary-errors');
  }

  // Methods
  async goto() {
    await this.page.goto('https://demowebshop.tricentis.com');
  }

  async clickLoginLink() {
    await this.loginLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      await this.logoutLink.waitFor({ state: 'visible', timeout: 5000 });
      return await this.logoutLink.isVisible();
    } catch {
      return false;
    }
  }
}
