import * as dotenv from 'dotenv';
dotenv.config();
import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/common/login.page.js";


test.setTimeout(60000);

test.use({ storageState: undefined });

const username = process.env.ADMIN_USERNAME!;
const password = process.env.ADMIN_PASSWORD!;

test('Admin Login Functionality', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle');

  await expect(page.locator('h1'))
    .toContainText("Analytics Dashboard", { timeout: 600000 });
});

test('Invalid Credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('admin@example.com', 'wrong-password');

  await expect(page.locator('form'))
    .toContainText('Wrong email or password.');
});


