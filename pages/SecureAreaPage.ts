import { type Locator, type Page } from '@playwright/test';

export class SecureAreaPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly logoutButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator('#core h1');
    this.logoutButton = page.locator("a[href='/logout']");
    this.flashMessage = page.locator('#flash');
  }

  async getHeadingText(): Promise<string> {
    return (await this.heading.textContent())?.trim() ?? '';
  }

  async getMessage(): Promise<string> {
    await this.flashMessage
      .waitFor({ state: 'visible', timeout: 5000 })
      .catch(() => {
        // If the flash message never appears, fall back to an empty string.
      });

    const raw = (await this.flashMessage.textContent()) ?? '';
    return raw.replace(/×\s*$/u, '').trim();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
