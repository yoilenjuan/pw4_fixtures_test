import { test, expect } from '@playwright/test';
import { blockAds } from '../fixtures/ad-blocker';
import { LoginPage } from '../pages/LoginPage';

test('browser contexts do not share login state', async ({ browser }) => {
  const contextA = await browser.newContext();
  await blockAds(contextA);

  const contextB = await browser.newContext();
  await blockAds(contextB);

  try {
    const pageA = await contextA.newPage();
    const loginPageA = new LoginPage(pageA);

    await loginPageA.goto();
    await loginPageA.login('practice', 'SuperSecretPassword!');

    await expect(pageA).toHaveURL(/\/secure$/);
    await expect(pageA.locator('#core h1')).toContainText('Secure Area');

    const pageB = await contextB.newPage();
    await pageB.goto('/secure');

    await expect(pageB).toHaveURL(/\/login$/);
    await expect(pageB.locator('#login')).toBeVisible();
  } finally {
    await contextA.close();
    await contextB.close();
  }
});
