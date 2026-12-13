import 'dotenv/config';
import assert from 'node:assert/strict';
import { chromium, expect } from '@playwright/test';
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
let modified = false;
let previous = { yandexId: '', googleId: '' };
try {
  await page.goto(base + '/admin/integrations');
  await expect(page).toHaveURL(/admin\/login/);
  await page.getByLabel('Пароль').fill(process.env.ADMIN_PASSWORD?.trim() || 'les2026');
  await page.getByRole('button', { name: 'Войти в кабинет', exact: true }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.locator('main')).toContainText('mikhail.denikin@gmail.com');
  await page.getByRole('link', { name: 'Почта и аналитика', exact: true }).click();
  await expect(page.locator('h1')).toContainText('Почта и аналитика');
  previous = await (await page.request.get(base + '/api/analytics')).json();
  await page.locator('input[name="googleId"]').fill('not-a-google-id');
  await page.getByRole('button', { name: 'Сохранить счётчики', exact: true }).click();
  await expect(page.locator('main').getByRole('alert')).toContainText('Проверьте формат');
  await page.locator('input[name="yandexId"]').fill('12345678');
  await page.locator('input[name="googleId"]').fill('G-TEST123456');
  modified = true;
  await page.getByRole('button', { name: 'Сохранить счётчики', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('Настройки сохранены');
  const configured = await (await page.request.get(base + '/api/analytics')).json();
  assert.equal(configured.yandexId, '12345678');
  assert.equal(configured.googleId, 'G-TEST123456');
  const remoteScripts = await page.locator('script[src*="mc.yandex"],script[src*="googletagmanager"]').count();
  assert.equal(remoteScripts, 0, 'private settings page never loads analytics');
  await page.screenshot({ path: '.data/screenshots/admin-integrations.png', fullPage: true });
  console.log('PASS: authenticated settings, invalid ID rejection, saved IDs returned by public config API, no analytics on admin.');
} finally {
  if (modified) {
    await page.goto(base + '/admin/integrations');
    await page.locator('input[name="yandexId"]').fill(previous.yandexId);
    await page.locator('input[name="googleId"]').fill(previous.googleId);
    await page.getByRole('button', { name: 'Сохранить счётчики', exact: true }).click();
    await expect(page.getByRole('status')).toContainText('Настройки сохранены');
    const restored = await (await page.request.get(base + '/api/analytics')).json();
    assert.deepEqual(restored, previous);
    console.log('Test IDs removed; original analytics configuration restored.');
  }
  await browser.close();
}
