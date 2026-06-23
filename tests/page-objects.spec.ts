import { test, expect } from '../fixtures/pages.fixture';

test('user can log in using page object fixtures', async ({
  loginPage,
  secureAreaPage,
}) => {
  await loginPage.goto();
  await loginPage.login('practice', 'SuperSecretPassword!');

  await expect(secureAreaPage.heading).toContainText('Secure Area');
  await expect(secureAreaPage.logoutButton).toBeVisible();

  const successMessage = await secureAreaPage.getMessage();
  expect(successMessage).toBe('You logged into a secure area!');

  await secureAreaPage.logout();

  const logoutMessage = await loginPage.getMessage();
  expect(logoutMessage).toBe('You logged out of the secure area!');
});
