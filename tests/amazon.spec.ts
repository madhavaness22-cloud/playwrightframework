import { test, expect } from '@playwright/test';

test('amazon', async ({ page }) => {
  await page.goto('https://amazon.com/');
  await page.locator("//a[@href='/ref=nav_logo']").click();
  await page.locator("//input[@placeholder='Search Amazon.in']");
  await page.fill('iphone17').click();
 
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Amazon/);
});
