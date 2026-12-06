import { test, expect } from '@playwright/test';

test.describe('HomePage', () => {
  test('all widgets are visible', async ({ page }) => {
    await page.clock.setFixedTime('2026-06-01T12:00:00.000Z');
    await page.goto('/');

    await expect(page.locator('[data-id="header-block"]')).toBeVisible();
    await expect(page.locator('[data-id="header-block"]')).toHaveScreenshot('header-block.png');
    await expect(page.locator('[data-id="hero-block"]')).toBeVisible();
    await expect(page.locator('[data-id="hero-block"]')).toHaveScreenshot('hero-block.png');
    await expect(page.locator('[data-id="link-buttons"]')).toBeVisible();
    await expect(page.locator('[data-id="link-buttons"]')).toHaveScreenshot('link-buttons.png');
    await expect(page.locator('[data-id="footer-block"]')).toBeVisible();
    await expect(page.locator('[data-id="footer-block"]')).toHaveScreenshot('footer-block.png');
  });
});
