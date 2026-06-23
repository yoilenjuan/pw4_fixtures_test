import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly loginPageLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginPageLink = page.locator('a.my-link[href="/login"]').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async openLoginPage(): Promise<void> {
    await this.loginPageLink.click();
  }
}
