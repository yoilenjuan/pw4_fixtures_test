import { test, expect } from '../fixtures/pages.fixture';

test('logged-in user can see secure area', async ({ loggedInSecureAreaPage }) => {
  await expect(loggedInSecureAreaPage.heading).toContainText('Secure Area');
  await expect(loggedInSecureAreaPage.logoutButton).toBeVisible();
});
