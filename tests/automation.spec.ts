import { test, expect } from '@playwright/test';

test('google application', async ({ page }) => {
  await page.goto('https://google.com/');
  const searchBox = page.locator("#APjFqb");

  await searchBox.fill("Automation test hub");
  await searchBox.press("Enter");
  await page.waitForTimeout(20000);
  await page .locator("(//div[@role='presentation'])[1]").click();
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Google/);
});