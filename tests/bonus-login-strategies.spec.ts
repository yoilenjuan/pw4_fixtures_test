import { test, expect } from '../fixtures/auth.fixture';
import { LoginPage } from '../pages/LoginPage';

test('logs in through the UI', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('practice', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/secure$/);
  await expect(page.locator('#core h1')).toContainText('Secure Area');
});

test('logs in using storageState', async ({ browser, storageStatePath }) => {
  const context = await browser.newContext({
    storageState: storageStatePath,
  });
  const page = await context.newPage();
  await page.goto('/secure');

  await expect(page.locator('#core h1')).toContainText('Secure Area');
  await expect(page.locator("a[href='/logout']")).toBeVisible();

  await context.close();
});
