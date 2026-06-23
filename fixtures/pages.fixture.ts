import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecureAreaPage } from '../pages/SecureAreaPage';

type PageFixtures = {
  loginPage: LoginPage;
  secureAreaPage: SecureAreaPage;
  loggedInSecureAreaPage: SecureAreaPage;
};

export const test = base.extend<PageFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  secureAreaPage: async ({ page }, use) => {
    await use(new SecureAreaPage(page));
  },

  loggedInSecureAreaPage: async ({ page, loginPage }, use) => {
    await loginPage.goto();
    await loginPage.login('practice', 'SuperSecretPassword!');

    const secureAreaPage = new SecureAreaPage(page);
    await use(secureAreaPage);
  },
});

export { expect } from '@playwright/test';
