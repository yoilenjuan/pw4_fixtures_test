import { type Locator, type Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#submit-login');
    this.flashMessage = page.locator('#flash');
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getMessage(): Promise<string> {
    await this.flashMessage
      .waitFor({ state: 'visible', timeout: 5000 })
      .catch(() => {
        // If the flash message never appears, fall back to an empty string.
      });

    const raw = (await this.flashMessage.textContent()) ?? '';
    // Strip any trailing close-icon character that Bootstrap alerts may include.
    return raw.replace(/×\s*$/u, '').trim();
  }
}
