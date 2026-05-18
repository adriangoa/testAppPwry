//import { test } from '@playwright/test';
import { test } from '../test-options';
import { faker } from '@faker-js/faker';

test.describe('Test suite 1', () => {
  test('First test', async ({ page }) => {
    await page.getByLabel('Email address').fill(faker.person.firstName());
  });

  test('Filter by parent test', async ({ page, formsLayoutPage }) => {
    await page
      .locator('nb-card')
      .filter({ has: page.getByRole('checkbox', { name: 'Check me out' }) })
      .getByRole('button')
      .click();
  });

  test('Get all labels', async ({ page, formsLayoutPage }) => {
    const listOfButtonTexts = await page.getByRole('button').allInnerTexts();
    console.log(listOfButtonTexts);
  });
});
