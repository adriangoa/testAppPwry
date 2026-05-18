import { expect, test } from '@playwright/test';
import { faker } from '@faker-js/faker';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:4200/pages/iot-dashboard');
});

test.describe('Test suite 1', () => {
  test.beforeEach(async ({ page }) => {
    await page.getByText('Forms').click();
  });

  test('First test', async ({ page }) => {
    await page.getByText('Form Layouts').click();
    await page.getByLabel('Email address').fill(faker.person.firstName());
  });

  test('Second test', async ({ page }) => {
    await page.getByText('Datepicker').click();
  });

  test('Filter by parent test', async ({ page }) => {
    await page.getByText('Form Layouts').click();
    await page
      .locator('nb-card')
      .filter({ has: page.getByRole('checkbox', { name: 'Check me out' }) })
      .getByRole('button')
      .click();
    await expect(
      page.locator('nb-card').filter({ hasText: 'Using the Grid' }),
    ).toHaveScreenshot();
  });

  test('Get all labels', async ({ page }) => {
    await page.getByText('Form Layouts').click();
    const listOfButtonTexts = await page.getByRole('button').allInnerTexts();
    console.log(listOfButtonTexts);
  });
});
