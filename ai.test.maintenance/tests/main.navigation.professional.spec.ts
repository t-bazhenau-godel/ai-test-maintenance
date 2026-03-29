import { test, expect } from '@playwright/test';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';

/**
 * TC-NAV-001: Main Page Navigation Buttons (Docs, API, Community)
 *
 * Covers all 17 manual test steps defined in docs/manual.test.case.md:
 *   Test 1  (Steps  1-2)  – homepage load and nav bar visibility
 *   Test 2  (Steps  3-4)  – Docs link presence and label
 *   Test 3  (Step   5)    – Docs link href path, accessible name, keyboard focus
 *   Test 4  (Steps  6-7)  – API link presence and label
 *   Test 5  (Step   8)    – API link href path, accessible name, keyboard focus
 *   Test 6  (Steps  9-10) – Community link presence and label
 *   Test 7  (Step   11)   – Community link href path, accessible name, keyboard focus
 *   Test 8  (Steps 12-13) – Docs navigation and browser back
 *   Test 9  (Steps 14-15) – API navigation and browser back
 *   Test 10 (Steps 16-17) – Community navigation and browser back
 *   Test 11 (Edge case)   – Navigation links hidden on mobile viewport
 */

/** Shared baseline URL – update once here if the homepage path changes. */
const HOME_URL = '/';

test.describe('TC-NAV-001: Main page navigation buttons (Docs, API, Community)', () => {
  let homePage: PlaywrightHomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new PlaywrightHomePage(page);
    await homePage.goto();
  });

  // ── Steps 1-2: Homepage load ───────────────────────────────────────────────

  test(
    'homepage loads with a visible title and navigation bar',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async ({ page }) => {
      // Anchor to the site branding suffix to exclude error pages and subpages
      await expect(page).toHaveTitle(/\| Playwright$/);
      // .first() prevents strict-mode errors if multiple <nav> elements exist
      await expect(page.getByRole('navigation').first()).toBeVisible();
    }
  );

  // ── Steps 3-5: Docs link ───────────────────────────────────────────────────

  test(
    '"Docs" link is visible and correctly labelled in the navigation bar',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async () => {
      await expect(homePage.docsNavLink).toBeVisible();
      await expect(homePage.docsNavLink).toHaveText('Docs');
    }
  );

  test(
    '"Docs" link has the correct href path, accessible name, and is keyboard-focusable',
    { tag: ['@TC-NAV-001', '@accessibility'] },
    async () => {
      // Assert the target path, not merely that the attribute is non-null
      await expect(homePage.docsNavLink).toHaveAttribute('href', /\/docs\//);
      await expect(homePage.docsNavLink).toHaveAccessibleName('Docs');
      await homePage.docsNavLink.focus();
      await expect(homePage.docsNavLink).toBeFocused();
    }
  );

  // ── Steps 6-8: API link ────────────────────────────────────────────────────

  test(
    '"API" link is visible and correctly labelled in the navigation bar',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async () => {
      await expect(homePage.apiNavLink).toBeVisible();
      await expect(homePage.apiNavLink).toHaveText('API');
    }
  );

  test(
    '"API" link has the correct href path, accessible name, and is keyboard-focusable',
    { tag: ['@TC-NAV-001', '@accessibility'] },
    async () => {
      // Assert the target path, not merely that the attribute is non-null
      await expect(homePage.apiNavLink).toHaveAttribute('href', /\/docs\/api\//);
      await expect(homePage.apiNavLink).toHaveAccessibleName('API');
      await homePage.apiNavLink.focus();
      await expect(homePage.apiNavLink).toBeFocused();
    }
  );

  // ── Steps 9-11: Community link ─────────────────────────────────────────────

  test(
    '"Community" link is visible and correctly labelled in the navigation bar',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async () => {
      await expect(homePage.communityNavLink).toBeVisible();
      await expect(homePage.communityNavLink).toHaveText('Community');
    }
  );

  test(
    '"Community" link has the correct href path, accessible name, and is keyboard-focusable',
    { tag: ['@TC-NAV-001', '@accessibility'] },
    async () => {
      // Assert the target path, not merely that the attribute is non-null
      await expect(homePage.communityNavLink).toHaveAttribute('href', /\/community\//);
      await expect(homePage.communityNavLink).toHaveAccessibleName('Community');
      await homePage.communityNavLink.focus();
      await expect(homePage.communityNavLink).toBeFocused();
    }
  );

  // ── Steps 12-13: Docs navigation ──────────────────────────────────────────

  test(
    'clicking "Docs" navigates to the documentation page; back button restores the homepage',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async ({ page }) => {
      await homePage.clickDocs();

      // Verify URL and page-specific content (not just a generic heading)
      await expect(page).toHaveURL(/\/docs\//);
      await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();

      // Step 13: browser back button restores the homepage with all three nav links intact
      await page.goBack();
      await expect(page).toHaveURL(HOME_URL);
      await expect(homePage.docsNavLink).toBeVisible();
      await expect(homePage.apiNavLink).toBeVisible();
      await expect(homePage.communityNavLink).toBeVisible();
    }
  );

  // ── Steps 14-15: API navigation ────────────────────────────────────────────

  test(
    'clicking "API" navigates to the API reference page; back button restores the homepage',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async ({ page }) => {
      await homePage.clickApi();

      // Verify URL and the exact H1 on the API reference landing page
      await expect(page).toHaveURL(/\/docs\/api\//);
      await expect(page.getByRole('heading', { name: 'Playwright Library', level: 1 })).toBeVisible();

      // Step 15: browser back button restores the homepage with all three nav links intact
      await page.goBack();
      await expect(page).toHaveURL(HOME_URL);
      await expect(homePage.docsNavLink).toBeVisible();
      await expect(homePage.apiNavLink).toBeVisible();
      await expect(homePage.communityNavLink).toBeVisible();
    }
  );

  // ── Steps 16-17: Community navigation ─────────────────────────────────────

  test(
    'clicking "Community" navigates to the community page; back button restores the homepage',
    { tag: ['@TC-NAV-001', '@smoke'] },
    async ({ page }) => {
      await homePage.clickCommunity();

      // Scoped to <main> to exclude footer or header occurrences of the same words
      await expect(page).toHaveURL(/\/community\//);
      await expect(
        page.locator('main').getByText(/Discord|Stack Overflow/i).first()
      ).toBeVisible();

      // Step 17: browser back button restores all three nav links on the homepage
      await page.goBack();
      await expect(page).toHaveURL(HOME_URL);
      await expect(homePage.docsNavLink).toBeVisible();
      await expect(homePage.apiNavLink).toBeVisible();
      await expect(homePage.communityNavLink).toBeVisible();
    }
  );

  // ── Edge cases ─────────────────────────────────────────────────────────────

  test.describe('edge cases', () => {
    test(
      'navigation links are hidden on a mobile viewport (hamburger menu replaces inline nav)',
      { tag: ['@TC-NAV-001', '@edge'] },
      async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 });
        await homePage.goto();

        // On narrow viewports the primary links collapse behind a menu toggle;
        // the toggle button must exist and the links must not be directly visible
        const menuButton = page.getByRole('button', { name: /menu|toggle navigation/i });
        await expect(menuButton).toBeVisible();
        await expect(homePage.docsNavLink).not.toBeVisible();
        await expect(homePage.apiNavLink).not.toBeVisible();
        await expect(homePage.communityNavLink).not.toBeVisible();
      }
    );

    test(
      'all nav links are reachable in sequence via the Tab key without mouse interaction',
      { tag: ['@TC-NAV-001', '@accessibility', '@edge'] },
      async ({ page }) => {
        // Move initial focus to the <body> so Tab traversal starts from the top
        // of the document rather than from a browser chrome element.
        await page.locator('body').press('Tab');

        const navLinks = [
          { locator: homePage.docsNavLink,      label: 'Docs'      },
          { locator: homePage.apiNavLink,        label: 'API'       },
          { locator: homePage.communityNavLink,  label: 'Community' },
        ];

        for (const { locator, label } of navLinks) {
          // Tab through the page until this link receives focus, or fail
          // after a bounded number of steps to prevent an infinite loop.
          const MAX_TABS = 30;
          let found = false;

          for (let i = 0; i < MAX_TABS; i++) {
            const focused = page.locator(':focus');
            const tagName = await focused.evaluate(el => el.tagName);
            const text    = await focused.textContent();

            if (tagName === 'A' && text?.trim() === label) {
              found = true;
              break;
            }
            await page.keyboard.press('Tab');
          }

          // The link must have been reachable within the tab budget
          expect(found, `"${label}" nav link was not reachable via Tab key within ${MAX_TABS} presses`).toBe(true);

          // The POM locator must agree with what the browser focused
          await expect(locator).toBeFocused();

          // The focused link must advertise the correct accessible name so that
          // screen-reader users hear the right announcement
          await expect(locator).toHaveAccessibleName(label);

          // The href must target the expected path segment – a bare '#' or
          // empty href would pass a plain toHaveAttribute('href') check but
          // would give keyboard users a broken destination
          await expect(locator).not.toHaveAttribute('href', '');
          await expect(locator).not.toHaveAttribute('href', '#');
        }
      }
    );
  });
});
