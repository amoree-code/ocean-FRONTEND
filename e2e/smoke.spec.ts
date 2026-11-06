import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// These tests need no backend: they cover what the template itself owns (guards, auth form,
// language switch, not-found). Add per-project flows that call a real or test backend next to them.

test('login page has no critical accessibility violations', async ({ page }) => {
  await page.goto('/login');
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.filter((v) => v.impact === 'critical')).toEqual([]);
});

test('anonymous visitors are sent to login', async ({ page }) => {
  await page.goto('/example-page');
  await expect(page).toHaveURL(/\/login/);
});

test('rejected credentials show an error', async ({ page }) => {
  await page.route('**/auth/login', (route) => route.fulfill({ status: 401, body: '{}' }));
  await page.goto('/login');
  await page.getByLabel('Email').fill('someone@example.com');
  await page.getByLabel('Password').fill('wrong-password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('alert')).toBeVisible();
});

test('language switch flips direction to RTL', async ({ page }) => {
  await page.goto('/login');
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
  await page.getByRole('button', { name: 'Language' }).click();
  await page.getByRole('menuitem', { name: 'العربية' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
});

test('unknown routes show the not-found page', async ({ page }) => {
  await page.goto('/does-not-exist');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
});
