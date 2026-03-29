# Legacy Test Analysis Report

**File Analysed:** `ai.test.maintenance/tests/main.navigation.spec.ts`

**Manual Reference:** `docs/manual.test.case.md` (TC-NAV-001)
**Date:** 2026-03-26
**Status:** Analysis only — no fixes applied

---

## Summary

The spec file covers the 17 steps defined in TC-NAV-001 but contains a mix of selector strategies, fixed waits, raw assertion APIs, and coverage gaps that collectively introduce flakiness, brittleness, and maintenance overhead. Several accessibility requirements stated in the manual test case are only partially implemented.

---

## Prioritized Issue Checklist

### P1 — High Priority (Flakiness / Correctness Risk)

- [ ] **[TIMING]** `page.waitForTimeout(2000)` used before the Docs URL assertion (test: *"clicking 'Docs' navigates…"*)
  > **Impact:** Arbitrary fixed wait does not guarantee the navigation has finished. On slow networks the 2 s may expire before the URL settles, causing intermittent failures. `toHaveURL()` already retries automatically — the wait adds latency without reliability.

- [ ] **[TIMING]** `page.waitForTimeout(3000)` used before the Community URL assertion (test: *"clicking 'Community' navigates…"*)
  > **Impact:** Same flakiness risk as above, amplified with a longer delay. Removes the self-healing retry behaviour built into Playwright matchers.

- [ ] **[ASSERTION]** Community URL checked with `expect(currentUrl).toBe(...)` using an exact string after capturing via `page.url()` (test: *"clicking 'Community' navigates…"*)
  > **Impact:** `page.url()` is evaluated at the point of capture and does not retry. If the page is still redirecting, the captured URL will be wrong. This bypasses Playwright's auto-waiting and makes the assertion non-deterministic.

- [ ] **[ASSERTION]** `homePage.communityNavLink.isVisible()` and `.innerText()` used instead of Playwright `expect` matchers (test: *"navigation bar displays a 'Community' link"*)
  > **Impact:** Raw API calls (`isVisible()`, `innerText()`) do not auto-retry on failure. A momentary DOM update during evaluation will produce a false-negative that `toBeVisible()` / `toHaveText()` would automatically recover from.

---

### P2 — Medium Priority (Brittleness / Selector Quality)

- [ ] **[SELECTOR]** `page.locator('#docs')` ID selector used for the Docs assertion (test: *"navigation bar displays a 'Docs' link"*)
  > **Impact:** HTML IDs are markup implementation details and often change during refactors. The Page Object already exposes `docsNavLink` using `getByRole('link', { name: 'Docs' })`, which is semantically stable. This test is inconsistent with the rest of the suite and will silently break if the `#docs` ID is removed.

- [ ] **[SELECTOR]** Raw XPath `xpath=//nav//a[contains(text(),"API")]` used for the API label assertion (test: *"navigation bar displays an 'API' link"*)
  > **Impact:** XPath is fragile to DOM-structure changes (nesting depth, tag names) and text-matching is case-sensitive in XPath. If an intermediate element is wrapped or the nav landmark changes, the locator silently stops matching. This bypasses the accessible-role locator already available in the Page Object.

- [ ] **[SELECTOR]** Inconsistent locator strategy across the suite — three different approaches are used for the same nav elements: `#docs` (ID), XPath, and `getByRole` via Page Object.
  > **Impact:** Maintenance overhead. A markup change may break only some tests while others pass, giving misleading results. The Page Object was introduced to centralise locators; bypassing it defeats this purpose.

---

### P3 — Low-to-Medium Priority (Coverage Gaps vs. Manual Test Case)

- [ ] **[COVERAGE]** Steps 13, 15, and 17 of TC-NAV-001 explicitly require navigating **back** using the browser's back button. The tests replace this with `homePage.goto()` (a direct navigation).
  > **Impact:** The back-button behaviour is never exercised. A regression where `history.back()` fails or produces an unexpected state (e.g., scroll position not restored, nav bar not re-rendered) would go undetected.

- [ ] **[COVERAGE]** Step 16 requires verifying that the Community page content reflects community resources (Discord, Stack Overflow, GitHub). The community navigation test only asserts the URL.
  > **Impact:** A redirect that lands on the correct URL but renders an error page or blank page would pass the test.

- [ ] **[COVERAGE]** Step 14 requires verifying API reference **content** after navigation. The test asserts only `getByRole('heading', { level: 1 })` — a generic heading present on every page.
  > **Impact:** Navigation to a wrong page that happens to contain any `<h1>` would satisfy the assertion. A content-specific check (e.g., "APIRequestContext" or "Playwright") is missing.

- [ ] **[COVERAGE]** Steps 5, 8, and 11 require verifying accessible name ("meaningful accessible name of 'Docs'/'API'/'Community'") as distinct from just checking `href` existence. The accessibility tests assert `toHaveAttribute('href')` only.
  > **Impact:** An `<a href="...">` with no inner text or a mis-spelled `aria-label` would pass these tests while failing screen-reader expectations.

---

### P4 — Low Priority (Redundancy / Maintainability)

- [ ] **[REDUNDANCY]** The combined smoke test *"all navigation buttons are visible and lead to their correct pages"* duplicates assertions already individually covered by six separate tests.
  > **Impact:** When a navigation link breaks, both the dedicated test and the smoke test fail, producing duplicate noise in CI reports. Any change to the expected nav behaviour requires updates in multiple locations.

- [ ] **[REDUNDANCY]** Community URL is asserted with two incompatible patterns in the same suite:
  - Individual test: `expect(currentUrl).toBe('https://playwright.dev/community/welcome')` (exact)
  - Smoke test: `expect(page).toHaveURL(/\/community\//)` (regex)
  > **Impact:** One assertion could pass while the other fails for the same URL. The expected value is not the single source of truth; any future URL change must be updated in both places.

- [ ] **[MAINTAINABILITY]** Manual step range comments (`// Step 3-4`, `// Steps 9-10`, etc.) embedded in test titles and bodies create a documentation dependency on the manual test case numbering.
  > **Impact:** If the manual test case is re-numbered or reorganised, comments become misleading without a corresponding spec update.

---

## Additional Findings

### Missing Navigation Target Checks

The POST-click assertions for Docs and API verify only the URL pattern, not the specific page landmark that confirms the correct destination was reached:
- Docs: asserts `toHaveURL(/\/docs\//)` and a generic `Installation` heading. If the Docs home page URL or heading changes, only the second check catches it.
- API: asserts `toHaveURL(/\/docs\/api\//)` and `getByRole('heading', { level: 1 })`. There is no assertion that the heading text relates to API content.

### Lack of Keyboard/Accessibility Completeness

The manual test case Step 5/8/11 specification is "accessible to screen readers with a meaningful accessible name." The current tests:
- ✅ Check the element is focusable via `.focus()` + `toBeFocused()`
- ✅ Implicitly verify role via POM's `getByRole('link', {...})`
- ❌ Do not assert the element's `aria-label` or computed accessible name explicitly
- ❌ Do not verify Tab-key navigation order (keyboard sequence)

### No Negative / Error Path Tests

The manual test case's fail criteria include elements being "missing, mislabeled, inaccessible, or non-clickable." No test verifies behaviour when a nav link is disabled or absent — this is out of scope for the current TC but represents a gap for regression coverage.

### POM Method `clickCommunity` Fully Delegated But Not Guarded

`PlaywrightHomePage.clickCommunity()` calls `.click()` without any wait for network idle or URL change. Combined with the hardcoded `waitForTimeout` in the spec, the navigation is being patched at the wrong layer. Full navigation wait logic belongs inside the POM action methods.

---

## Issue Summary Table

| # | Category | Severity | Test(s) Affected | One-Line Impact |
|---|----------|----------|-----------------|-----------------|
| 1 | Timing | High | Docs navigation | Fixed wait → flakiness on slow networks |
| 2 | Timing | High | Community navigation | Fixed wait → bypasses auto-retry |
| 3 | Assertion | High | Community navigation | `page.url()` is synchronous → non-deterministic |
| 4 | Assertion | High | Community label | Raw API calls skip Playwright retry → false negatives |
| 5 | Selector | Medium | Docs label | `#docs` ID → brittle to markup changes |
| 6 | Selector | Medium | API label | XPath → brittle to DOM structure changes |
| 7 | Selector | Medium | Docs + API label | Mixed strategies → inconsistent maintenance surface |
| 8 | Coverage | Medium | Docs/API/Community navigation | Back-button flow never exercised |
| 9 | Coverage | Medium | Community navigation | No page-content verification after click |
| 10 | Coverage | Medium | API navigation | Generic heading check — not API-specific |
| 11 | Accessibility | Medium | All focusability tests | Accessible name not explicitly asserted |
| 12 | Redundancy | Low | Smoke test | Duplicate assertions inflate CI failure noise |
| 13 | Redundancy | Low | Community URL | Two incompatible URL assertions in same suite |
| 14 | Maintainability | Low | All tests | Step-range comments tied to manual TC numbering |
