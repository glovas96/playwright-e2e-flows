import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const authFile = path.join('playwright', '.auth', 'user.json');

test.describe.configure({ mode: 'serial' });

test('authenticate and persist storage state', async ({ page }) => {
  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await page.route('**/api/stats', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ count: 7 }),
    })
  );
  await page.goto('/');
  await page.locator('form[aria-label="login"] input[name="user"]').fill('demo');
  await page.getByRole('button', { name: 'enter' }).click();
  await expect(page.getByRole('heading', { name: 'dashboard' })).toBeVisible();
  await page.context().storageState({ path: authFile });
});

test('dashboard shows stubbed stats', async ({ browser }) => {
  const context = await browser.newContext({
    storageState: authFile,
    baseURL: 'http://127.0.0.1:4173',
  });
  const page = await context.newPage();
  await page.route('**/api/stats', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ count: 7 }),
    })
  );
  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('count: 7');
  await context.close();
});