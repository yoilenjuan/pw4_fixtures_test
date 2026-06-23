import { test, expect } from '../fixtures/homePage.fixture';
import { LoginPage } from '../pages/LoginPage';

test('user can navigate from home page to login page', async ({ page, homePage }) => {
  await homePage.goto();
  await homePage.openLoginPage();

  await expect(page).toHaveURL(/\/login$/);

  const loginPage = new LoginPage(page);
  await expect(loginPage.usernameInput).toBeVisible();
});
