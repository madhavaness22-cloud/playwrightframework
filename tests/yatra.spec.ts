import { test, expect } from '@playwright/test';

test(' yatra application', async ({ page }) => {
  await page.goto('http://yatra.com/');
  await page.waitForTimeout(2000);
  await page.locator("//p[@for='mobile-number']").click();
  await page.locator("//input[@type='email']").fill('kumarmadhavan71@gmail.com');
  await page.locator("//input[@type='password']").fill('Madhavan@#22');
  await page.locator("//button[@class='style_btnRed__wlTvW']").click();
  await page.locator("(//p[@class='MuiTypography-root MuiTypography-body1 css-1qlpvsg'])[1]").click();
  await page.locator("(//p[@class='MuiTypography-root MuiTypography-body1  css-j7m7g0'])[1]").fill('PUNE');
  await page.locator("//div[@class='fw-400 fs-12 mt-1 text-grey-main']").click();
  await page.locator("(//p[@class='MuiTypography-root MuiTypography-body1 css-1qlpvsg'])[1]").click();
  await page.locator("//p[@title='Chennai']").click();
  await page.locator("(//p[@class='MuiTypography-root MuiTypography-body1  css-hfzt6l'])[1]").click();
  await page.locator("(//span[@class='css-1qzi7fi'])[1]").click();
  await page.locator("//div[@class='css-13lub7m']").click();
  await page.locator("(//span[@class='css-1qzi7fi'])[2]").click();
  await page.locator("//div[@class='css-d6c8u4']").click();
  await page.locator("(//span[@class='css-1qzi7fi'])[1]").click();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/yatra/);
});