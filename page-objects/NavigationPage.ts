import { Page } from '@playwright/test';

export class NavigationPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateToFormsLayoutPage() {
    this.expandMenuItem('Forms');
    await this.page.getByText('Form Layouts').click();
  }

  async navigateToDatePickerPage() {
    this.expandMenuItem('Forms');
    await this.page.getByText('Datepicker').click();
  }

  async navigateToSmartTablePage() {
    this.expandMenuItem('Tables & Data');
    await this.page.getByText('Smart Table').click();
  }

  async navigateToToastrPage() {
    this.expandMenuItem('Modal & Overlays');
    await this.page.getByText('Toastr').click();
  }

  async navigateToTooltipPage() {
    this.expandMenuItem('Modal & Overlays');
    await this.page.getByText('Tooltip').click();
  }

  async expandMenuItem(menuTitle: string) {
    const menuItem = await this.page.getByTitle(menuTitle);
    const menuStatus = await menuItem.getAttribute('aria-expanded');
    if (menuStatus == 'false') {
      await menuItem.click();
    }
  }
}
