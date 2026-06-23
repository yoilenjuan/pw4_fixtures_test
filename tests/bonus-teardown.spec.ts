import { test as base, expect, type Page } from '@playwright/test';
import { blockAds } from '../fixtures/ad-blocker';

type TeardownFixture = {
  loggedPage: Page;
};

const test = base.extend<TeardownFixture>({
  loggedPage: async ({ page }, use) => {
    const username = page.locator('#username');
    const password = page.locator('#password');
    const loginButton = page.locator('#submit-login');

    console.log('fixture setup');

    await blockAds(page.context());
    await page.goto('/login');
    await username.fill('practice');
    await password.fill('SuperSecretPassword!');
    await loginButton.click();
    await page.waitForURL('**/secure');

    await use(page);

    console.log('fixture cleanup');
  },
});

test('teardown logging', async ({ loggedPage }) => {
  await expect(loggedPage).toHaveURL(/\/secure$/);
});
