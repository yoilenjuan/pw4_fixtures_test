import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('invalid user cannot log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('wrongUser', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/login$/);
  await expect(loginPage.flashMessage).toContainText(/invalid/i);
});
