import fs from 'node:fs';
import path from 'node:path';
import { test as base } from '@playwright/test';
import { blockAds } from './ad-blocker';
import { LoginPage } from '../pages/LoginPage';

type AuthFixtures = {
  storageStatePath: string;
};

export const test = base.extend<object, AuthFixtures>({
  storageStatePath: [
    async ({ browser }, use) => {
      const authDir = path.resolve('.auth');
      if (!fs.existsSync(authDir)) {
        fs.mkdirSync(authDir, { recursive: true });
      }

      const storageStatePath = path.resolve(
        authDir,
        'expandtesting-storageState.json'
      );

      const context = await browser.newContext();
      await blockAds(context);

      const page = await context.newPage();
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login('practice', 'SuperSecretPassword!');
      await page.waitForURL('**/secure');
      await page.waitForLoadState('domcontentloaded');

      await context.storageState({ path: storageStatePath });
      await context.close();

      await use(storageStatePath);
    },
    { scope: 'worker', timeout: 60000 } as const,
  ],
});

export { expect } from '@playwright/test';
