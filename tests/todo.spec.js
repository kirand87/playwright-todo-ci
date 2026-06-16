const { test, expect } = require('@playwright/test');

test('add todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  await page.locator('.new-todo').fill('Learn CI/CD');
  await page.locator('.new-todo').press('Enter');

  await expect(page.locator('.todo-list li')).toHaveCount(1);
});