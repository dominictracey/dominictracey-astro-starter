import { test, expect } from '@playwright/test';

test('home page renders', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('text=dominictracey.com')).toBeVisible();
  await expect(page.locator('text=Recent Projects')).toBeVisible();
});
