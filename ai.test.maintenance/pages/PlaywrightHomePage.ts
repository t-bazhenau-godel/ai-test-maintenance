import { expect, type Locator, type Page } from '@playwright/test';

export class PlaywrightHomePage {
  readonly page: Page;
  readonly getStartedLink: Locator;
  readonly installationHeader: Locator;

  // Navigation bar links
  readonly docsNavLink: Locator;
  readonly apiNavLink: Locator;
  readonly communityNavLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.installationHeader = page.getByRole('heading', { name: 'Installation' });

    // Navigation bar locators using accessible roles and names
    this.docsNavLink = page.getByRole('link', { name: 'Docs' });
    this.apiNavLink = page.getByRole('link', { name: 'API' });
    this.communityNavLink = page.getByRole('link', { name: 'Community' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async getStarted() {
    await this.getStartedLink.click();
    await expect(this.installationHeader).toBeVisible();
  }

  async clickDocs() {
    await this.docsNavLink.click();
  }

  async clickApi() {
    await this.apiNavLink.click();
  }

  async clickCommunity() {
    await this.communityNavLink.click();
  }
}
