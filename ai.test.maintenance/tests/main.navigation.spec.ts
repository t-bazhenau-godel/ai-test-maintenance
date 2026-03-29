/**
 * SUPERSEDED — this legacy file has been consolidated into:
 *   tests/main.navigation.professional.spec.ts
 *
 * Kept as a historical reference to document the issues fixed during the
 * maintenance cycle (see docs/suite-maintenance-summary.md).
 *
 * Known issues IN THE ORIGINAL (do NOT re-introduce):
 *   1. page.locator('#docs')                   — broken ID; no such element exists
 *   2. XPath //nav//a[contains(text(),"API")]   — fragile, mixes selector paradigms
 *   3. page.waitForTimeout(2000 / 3000)         — hard sleeps; mask real failures
 *   4. .isVisible() / .innerText()              — bypasses retry-able expect API
 *   5. expect(url).toBe('https://playwright.dev/community/welcome')
 *                                               — hardcoded full URL; brittle
 *   6. getByRole('heading', { level: 1 })       — no `name`; matches any H1
 *   7. Combined smoke test                      — duplicated every individual scenario
 */
import { test } from '@playwright/test';

// Entire suite is skipped; canonical coverage lives in main.navigation.professional.spec.ts
test.describe.skip('TC-NAV-001 (LEGACY – superseded)', () => {
  test('placeholder – see main.navigation.professional.spec.ts', () => {});
});
