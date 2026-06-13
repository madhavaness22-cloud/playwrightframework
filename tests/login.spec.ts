import { test, expect } from '@playwright/test';

test('Vtiger invalid Login', async ({ page }) => {

  await page.goto('http://localhost:100');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin123");
  await page.locator("//input[@name='Login']").click();
  await expect(page).toHaveTitle(/vtiger CRM/);
});



test('Vtiger valid Login', async ({ page }) => {

  await page.goto('http://localhost:100');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin");
  await page.locator("//input[@name='Login']").click();
  await expect(page).toHaveTitle(/vtiger CRM/);
});


test('Vtiger Logout', async ({ page }) => {

  await page.goto('http://localhost:100');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin");
  await page.locator("//input[@name='Login']").click();
  await page.locator("//a[@href='index.php?module=Users&action=Logout']").click();
  await expect(page).toHaveTitle(/vtiger CRM/);
});


test('Vtiger create lead', async ({ page }) => {

  await page.goto('http://localhost:100');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin");
  await page.locator("//input[@name='Login']").click();
  await page.locator("//a[@href='index.php?module=Leads&action=EditView&return_module=Leads&return_action=DetailView']").click();
  await page.locator("//a[text()='New Lead']").click();
  await page.locator("//select[@name='salutationtype']").selectOption({label: 'Mr.'});
  await page.locator("//input[@name='firstname']").fill("Nrendra") ; 
  await page.locator("//input[@name='lastname']").fill("Modi");
  await page.locator("//input[@name='company']").fill("BJP");
  await page.locator("//input[@name='designation']").fill("PM");
  await page.locator("//input[@name='city']").fill("PUNE'"); 
  await page.locator("//input[@name='state']").fill("MAHARASTRA")
  await page.locator("//input[@name='phone']").fill("0123456789");
  await page.locator("//input[@name='mobile']").fill("9876543210");
  await page.locator("//input[@name='fax']").fill("123"); 
  await page.locator("//input[@name='email']").fill("Modi@123");
  await page.locator("//input[@name='button']").first().click();
  await expect(page).toHaveTitle(/vtiger CRM/);
});





test('Vtiger create lead ', async ({ page }) => {

  await page.goto('http://localhost:100');
  await page.locator("//input[@name='user_name']").fill("admin");
  await page.locator("//input[@name='user_password']").fill("admin");
  await page.locator("//input[@name='Login']").click();
  await page.locator("////a[@class='currentTab']").click();
  await page.locator("//input[@name='lastname']").nth(1).fill("Modi");
  await Page.locator("//input[@name='company']").fill("BJP");
  await page.locator("//input[@title='Search [Alt+Q]']").click();
  
  await expect(page).toHaveTitle(/vtiger CRM/);
});

