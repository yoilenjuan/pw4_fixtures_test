import { test as base, type Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type LoggedInFixture = {
  loggedInPage: Page;
};

export const test = base.extend<LoggedInFixture>({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('practice', 'SuperSecretPassword!');
    await page.waitForURL('**/secure');

    await use(page);
  },
});

export { expect } from '@playwright/test';
