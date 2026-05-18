import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:4200/pages/iot-dashboard');
});

test('wait test', async ({ page }) => {
  await page.goto('http://www.uitestingplayground.com/ajax');
  await page.getByRole('button').click();

  //await page.waitForSelector('.bg-success');

  //await page.waitForLoadState('networkidle');

  await page.waitForResponse('**/ajaxdata');
  const textReceived = await page.locator('.bg-success').allInnerTexts();
  expect(textReceived).toContain('Data loaded with AJAX get request.');
});

test('Checkboxes test', async ({ page }) => {
  await page.goto('http://localhost:4200/pages/iot-dashboard');
  await page.getByTitle('Modal & Overlays').click();
  await page.getByText('Toastr').click();
  const checkboxes = await page.getByRole('checkbox');
  for (const checkbox of await checkboxes.all()) {
    await checkbox.uncheck({ force: true });
    await expect(checkbox).not.toBeChecked();
  }
});

test('list test', async ({ page }) => {
  //await page.locator('ngx-header nb-select button').click();
  const options = page.locator('ul nb-option');
  // await expect(options).toHaveText([
  //     'Light',
  //     'Dark',
  //     'Cosmic',
  //     'Corporate',
  // ]);
  //await options.filter({ hasText: 'Cosmic' }).click();
  // await expect(page.locator('nb-layout-header')).toHaveCSS(
  //     'background-color',
  //     'rgb(50, 50, 89)',
  // );

  const colors: { [key: string]: string } = {
    Light: 'rgb(255, 255, 255)',
    Dark: 'rgb(34, 43, 69)',
    Cosmic: 'rgb(50, 50, 89)',
    Corporate: 'rgb(255, 255, 255)',
  };

  const menu = page.locator('ngx-header nb-select button');
  await menu.click();
  for (let color in colors) {
    await options.filter({ hasText: color }).click();
    await expect(page.locator('nb-layout-header')).toHaveCSS(
      'background-color',
      colors[color],
    );
    if (!color.includes('Corporate')) await menu.click();
  }
});

test('tooltip test', async ({ page }) => {
  await page.getByTitle('Modal & Overlays').click();
  await page.getByText('Tooltip').click();
  await page.getByRole('button', { name: 'Top' }).hover();
  await expect(page.locator('nb-tooltip')).toHaveText('This is a tooltip');
});

test('dialog box', async ({ page }) => {
  await page.getByTitle('Tables & Data').click();
  await page.getByText('Smart Table').click();

  await page.on('dialog', (dialog) => {
    expect(dialog.message()).toEqual('Are you sure you want to delete?');
    dialog.dismiss();
  });

  await page
    .locator('tbody tr')
    .filter({ hasText: 'mdo@gmail.com' })
    .locator('.nb-trash')
    .click();

  await expect(page.locator('tbody tr').first()).not.toHaveText(
    'mdo@gmail.com',
  );
});

test('filter in table', async ({ page }) => {
  await page.getByTitle('Tables & Data').click();
  await page.getByText('Smart Table').click();

  const listOfAges = ['20', '30', '200'];

  for (let age of listOfAges) {
    await page.locator('input-filter').getByPlaceholder('Age').clear();
    await page.locator('input-filter').getByPlaceholder('Age').fill(age);
    await page.waitForTimeout(500);

    const rows = await page.locator('tbody tr').all();
    for (let row of rows) {
      const cellValue = await row.locator('td').last().textContent();
      if (age != '200') {
        expect(cellValue).toEqual(age);
      } else {
        expect(cellValue).toEqual(' No data found ');
      }
    }
  }
});

test('slider test', async ({ page }) => {
  //   const tempSlider = page.locator(
  //     '[tabtitle="Temperature"] ngx-temperature-dragger circle',
  //   );

  //   await tempSlider.evaluate((node) => {
  //     node.setAttribute('cx', '232.63');
  //     node.setAttribute('cy', '232.63');
  //   });
  //   await tempSlider.click();

  const tempSliderBox = page.locator(
    '[tabtitle="Temperature"] ngx-temperature-dragger',
  );
  await tempSliderBox.scrollIntoViewIfNeeded();
  const box = await tempSliderBox.boundingBox();

  if (!box) {
    throw new Error('The temperatur slider is not displayed');
  }
  const x = box?.x + box?.width / 2;
  const y = box?.y + box?.height / 2;

  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y, { steps: 50 });
  await page.mouse.move(x + 100, y + 100, { steps: 50 });
  await page.mouse.up();
  await expect(tempSliderBox).toContainText('30');
});
