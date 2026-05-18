import { test } from '@playwright/test';
import { NavigationPage } from '../page-objects/NavigationPage';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:4200/pages/iot-dashboard');
});

test('page object test', async ({ page }) => {
  const navigationPage = new NavigationPage(page);
  await navigationPage.navigateToFormsLayoutPage();
  await navigationPage.navigateToDatePickerPage();
  await navigationPage.navigateToSmartTablePage();
  await navigationPage.navigateToToastrPage();
  await navigationPage.navigateToTooltipPage();
});
