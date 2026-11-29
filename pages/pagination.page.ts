
import { Page, Locator } from '@playwright/test';

export class PaginationPage {
  readonly pagination: Locator;
  readonly firstButton: Locator;
  readonly previousButton: Locator;
  readonly nextButton: Locator;
  readonly lastButton: Locator;
  readonly activePage: Locator;
  readonly pageSizeDropdown: Locator;
  readonly productCards: Locator;

  constructor(private page: Page) {
    this.pagination = page.locator('ngb-pagination');

    this.firstButton = this.pagination.getByRole('link', {
      name: 'First'
    });

    this.previousButton = this.pagination.getByRole('link', {
      name: 'Previous'
    });

    this.nextButton = this.pagination.getByRole('link', {
      name: 'Next'
    });

    this.lastButton = this.pagination.getByRole('link', {
      name: 'Last'
    });

    this.activePage = this.pagination.locator(
      'li.page-item.active'
    );

    this.pageSizeDropdown = page.locator(
      '.page-size-container select'
    );

    this.productCards = page.locator('.product-box');
  }

  async goToPage(pageNumber: number) {
    await this.pagination
      .getByRole('link', {
        name: String(pageNumber),
        exact: true
      })
      .click();
  }

  async goToNextPage() {
    await this.nextButton.click();
  }

  async goToPreviousPage() {
    await this.previousButton.click();
  }

  async goToFirstPage() {
    await this.firstButton.click();
  }

  async goToLastPage() {
    await this.lastButton.click();
  }

  async selectPageSize(size: number) {
    await this.pageSizeDropdown.selectOption(String(size));
  }

  async getActivePageNumber() {
    return (await this.activePage.innerText()).trim();
  }

  async getProductCount() {
    return await this.productCards.count();
  }

  async getProductNames() {
    return await this.productCards.locator('h2').allTextContents();
  }

  async isNextDisabled() {
    return await this.nextButton
      .locator('xpath=..')
      .evaluate(element =>
        element.classList.contains('disabled')
      );
  }

  async isPreviousDisabled() {
    return await this.previousButton
      .locator('xpath=..')
      .evaluate(element =>
        element.classList.contains('disabled')
      );
  }

  async isFirstDisabled() {
  return await this.firstButton
    .locator('xpath=..')
    .evaluate(element =>
      element.classList.contains('disabled')
    );
}

async isLastDisabled() {
  return await this.lastButton
    .locator('xpath=..')
    .evaluate(element =>
      element.classList.contains('disabled')
    );
}

}
