import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

async function signIn(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

async function signInAndWait(page: Page, email: string, password: string) {
  await signIn(page, email, password);
  await page.waitForURL((url) => !url.pathname.startsWith('/login'));
  // The layout reflows once on first paint (sidebar picks desktop/mobile); wait for it to settle.
  await page.waitForLoadState('networkidle');
}

test('login page has no critical accessibility violations', async ({ page }) => {
  await page.goto('/login');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'critical')).toEqual([]);
});

test('anonymous visitors are sent to login', async ({ page }) => {
  await page.goto('/example-page');
  await expect(page).toHaveURL(/\/login/);
});

test('wrong credentials show an error', async ({ page }) => {
  await signIn(page, 'admin@example.com', 'wrong');
  await expect(page.getByRole('alert')).toBeVisible();
});

test('signed-in user filters and paginates through the URL', async ({ page }) => {
  await signInAndWait(page, 'admin@example.com', 'admin123');
  await page.goto('/example-page');
  await expect(page.getByRole('heading', { name: 'Example page' })).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page).toHaveURL(/page=2/);

  await page.getByRole('combobox', { name: 'Status' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();
  await expect(page).toHaveURL(/status=active/);
  await expect(page).toHaveURL(/page=1/);
});

test('language switch flips direction to RTL', async ({ page }) => {
  await signInAndWait(page, 'user@example.com', 'user123');
  // Home animates a chart; use a calm page so the menu is stable under CI load.
  await page.goto('/example-page');
  await expect(page.getByRole('heading', { name: 'Example page' })).toBeVisible();
  await page.getByRole('button', { name: 'Language' }).click();
  await page.getByRole('menuitem', { name: 'العربية' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('unknown routes show the not-found page', async ({ page }) => {
  await signInAndWait(page, 'user@example.com', 'user123');
  await page.goto('/does-not-exist');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});

test('admin creates and deletes an item', async ({ page }) => {
  await signInAndWait(page, 'admin@example.com', 'admin123');
  await page.goto('/example-page');
  await page.getByRole('button', { name: 'New item' }).click();
  await page.getByLabel('Name').fill('E2E item');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Item created')).toBeVisible();
  await expect(page.getByRole('link', { name: 'E2E item' })).toBeVisible();

  await page
    .getByRole('row', { name: /E2E item/ })
    .getByRole('button', { name: 'Actions' })
    .click();
  await page.getByRole('menuitem', { name: 'Delete' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByRole('link', { name: 'E2E item' })).toHaveCount(0);
});

test('regular users do not see admin controls', async ({ page }) => {
  await signInAndWait(page, 'user@example.com', 'user123');
  await page.goto('/example-page');
  await expect(page.getByRole('heading', { name: 'Example page' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'New item' })).toHaveCount(0);
});

test('a missing item shows an error instead of hanging', async ({ page }) => {
  await signInAndWait(page, 'admin@example.com', 'admin123');
  await page.goto('/example-page/9999');
  await expect(page.getByText('The requested item was not found.')).toBeVisible({ timeout: 5000 });
});

test('an out-of-range page goes back to the last page', async ({ page }) => {
  await signInAndWait(page, 'admin@example.com', 'admin123');
  await page.goto('/example-page?page=99');
  await expect(page).toHaveURL(/page=3/);
});
