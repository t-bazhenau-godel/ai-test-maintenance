import { test, expect } from '@playwright/test';
import {  PlaywrightHomePage } from '../pages/PlaywrightHomePage';

test.describe('Playwright.dev - Get Started Guide', () => {
  test('has title', async ({ page }) => {
    const playwrightHome = new PlaywrightHomePage(page);
    await playwrightHome.goto();

    await expect(page).toHaveTitle(/Playwright/);
  });

  test('get started link navigates to Installation page', async ({ page }) => {
    const playwrightHome = new PlaywrightHomePage(page);
    await playwrightHome.goto();
    await playwrightHome .getStarted();

    await expect(page).toHaveURL(/.*intro/);
    await expect(playwrightHome.installationHeader).toBeVisible();
  });
});
