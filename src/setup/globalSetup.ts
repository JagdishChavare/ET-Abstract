import { chromium, firefox, webkit } from '@playwright/test';
import * as dotenv from 'dotenv';
dotenv.config();

async function saveAuth(browser: any, name: string) {
  const b = await browser.launch({ headless: true });
  const page = await b.newPage();

  await page.goto(process.env.LOGIN_URL!, { timeout: 120000, waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(process.env.ADMIN_USERNAME!);
  await page.getByRole('textbox', { name: 'Password' }).fill(process.env.ADMIN_PASSWORD!);
  await page.getByRole('button', { name: 'Log In' }).click();
 await page.waitForSelector('text=Manage Scorecard', { timeout: 120000 });

 
  await page.context().storageState({ path: `auth-${name}.json` });

  await b.close();
  console.log(`Auth state saved for ${name}`);
}

export default async function globalSetup() {
  console.log('Starting global setup...');

  await saveAuth(chromium, 'chromium');
  await saveAuth(firefox, 'firefox');
  await saveAuth(webkit, 'webkit');

  console.log('Global setup complete.');
}
