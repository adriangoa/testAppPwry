import { test as base } from '@playwright/test';

export type TestOptions = {
  formsLayoutPage: string;
};

export const test = base.extend<TestOptions>({
  formsLayoutPage: [
    async ({ page }, use) => {
      await page.goto('http://localhost:4200/pages/iot-dashboard');
      await page.getByText('Forms').click();
      await page.getByText('Form Layouts').click();
      await use('');
    },
    { auto: true },
  ],
});
