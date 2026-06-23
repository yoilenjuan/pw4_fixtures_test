import { test, expect } from '../fixtures/auth.fixture';

test('user can open secure area using saved storage state', async ({
  browser,
  storageStatePath,
}) => {
  const context = await browser.newContext({
    storageState: storageStatePath,
  });

  const page = await context.newPage();
  await page.goto('/secure');

  await expect(page.locator('#core h1')).toContainText('Secure Area');
  await expect(page.locator("a[href='/logout']")).toBeVisible();

  await context.close();
});
