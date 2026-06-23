import { test, expect } from '../fixtures/loggedIn.fixture';

test('loggedInPage starts test in authenticated state', async ({ loggedInPage }) => {
  await expect(loggedInPage).toHaveURL(/\/secure$/);
  await expect(loggedInPage.locator('#core h1')).toContainText('Secure Area');
  await expect(loggedInPage.locator("a[href='/logout']")).toBeVisible();
});
