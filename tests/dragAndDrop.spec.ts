import { expect, test } from '@playwright/test';
import { argosScreenshot } from '@argos-ci/playwright';

test('dragAndDropTest @CICD', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/demo-site/draganddrop');
  await argosScreenshot(page, 'homepage');
  const iframe = page.frameLocator('[rel-title="Photo Manager"] iframe');

  await iframe
    .getByRole('heading', { name: 'High Tatras 2' })
    .dragTo(iframe.locator('#trash'), { steps: 50 });

  await iframe.getByRole('heading', { name: 'High Tatras 3' }).hover();
  await page.mouse.down();
  await iframe.locator('#trash').hover();
  await page.mouse.up();
  await argosScreenshot(page, 'Drag and drop done');

  await expect(iframe.locator('#trash li h5')).toHaveText([
    'High Tatras 2',
    'High Tatras 3',
  ]);
});
