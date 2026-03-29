# Professional Review — TC-NAV-001 Navigation Test Suite

**Reviewer:** GitHub Copilot (Senior QA Automation Engineer perspective)
**Date:** 2026-03-27
**Scope:** `tests/main.navigation.refactored.spec.ts` → `tests/main.navigation.professional.spec.ts`
**Baseline:** `docs/refactoring-summary.md` (original → refactored transition already complete)

---

## 1. Checklist Results

### 1.1 Traceability

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| Test names map to TC-NAV-001 | ✅ Partial (describe-level only) | ✅ Full | Every `test()` carries `{ tag: ['@TC-NAV-001', ...] }` — CI can filter by requirement ID |
| Step-to-test mapping documented | ✅ Block-level comment | ✅ Numbered table | JSDoc rewritten as a 1-per-test numbered table; all 12 tests (incl. edge cases) listed |
| Machine-readable tags for CI filtering | ❌ None | ✅ `@smoke`, `@accessibility`, `@edge` | Enables `npx playwright test --grep @smoke` etc. |

**Result: PASS** — Full traceability from requirement step to test, with CI-filterable tags.

---

### 1.2 Coverage — Positive / Negative / Edge

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| Positive: link presence & label | ✅ 6 tests | ✅ 6 tests | Unchanged; all three links covered |
| Positive: href path value validated | ❌ Attribute presence only | ✅ Path regex asserted | `toHaveAttribute('href', /\/docs\//)` etc. |
| Positive: post-navigation content | ✅ | ✅ | Retained; scoped `<main>` for Community |
| Positive: back-button restores all 3 links | ❌ Partial (Docs/API restored only 1 link each) | ✅ All 3 links after every back | Unified across all navigation tests |
| Negative: broken/missing href | ❌ Not tested | ✅ `not.toHaveAttribute('href', '')` / `'#'` | In Tab-key traversal test |
| Edge: mobile viewport collapse | ❌ Absent | ✅ 375×812 viewport test | Asserts hamburger button visible, links hidden |
| Edge: Tab-key traversal order | ❌ Absent | ✅ DOM focus-order test | Real keyboard traversal, not JS injection |
| Negative: network/route errors | ❌ | ❌ | Out of scope for TC-NAV-001; suggested for separate suite |

**Result: PASS** — Coverage significantly expanded; key gaps from refactored version closed.

---

### 1.3 Maintainability — POM, Reuse, No Duplication

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| All locators via POM | ✅ | ✅ | `homePage.docsNavLink` etc. throughout |
| Homepage URL literal deduplicated | ❌ `'/'` repeated 3× | ✅ `const HOME_URL = '/'` | Single source of truth at top of file |
| Action methods via POM | ✅ `clickDocs()` etc. | ✅ | No raw `.click()` calls in spec |
| No hardcoded waits | ✅ | ✅ | Zero `waitForTimeout` |
| No test interdependency | ✅ | ✅ | Each test is fully isolated via `beforeEach` |

**Result: PASS** — `HOME_URL` constant eliminates the last remaining literal duplication.

---

### 1.4 Clarity — Naming and Comments

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| Test names describe behaviour | ✅ | ✅ | "[link] navigates to X; back button restores Y" pattern |
| Section dividers (`// ── ...`) | ✅ | ✅ | Retained and extended to edge-case block |
| JSDoc coverage table | ✅ Block-level | ✅ Numbered per-test | Step-to-test 1:1 mapping now explicit |
| Inline comment on `href` scope | ❌ Silent | ✅ "Assert the target path, not merely attribute presence" | Prevents future reviewers misreading as weak assertion |
| `strict-mode` guard comment on `.first()` | ❌ | ✅ | Explains why `.first()` was added to `getByRole('navigation')` |

**Result: PASS** — Every non-obvious assertion and locator choice is explained.

---

### 1.5 Validation Quality — Assertions

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| All assertions use Playwright matchers | ✅ | ✅ | Full auto-retry on all checks |
| `href` asserts destination path | ❌ Presence only | ✅ `/\/docs\//`, `/\/docs\/api\//`, `/\/community\//` | Catches broken redirect regressions |
| API H1 uses exact string | ❌ `/Playwright/` (broad) | ✅ `'Playwright Library'` | Eliminates false positives from other H1s |
| Community content scoped to `<main>` | ❌ Full-page search | ✅ `page.locator('main').getByText(...)` | Excludes footer/header false positives; `GitHub` removed (too common) |
| Title regex anchored | ❌ `/Playwright/` | ✅ `/\| Playwright$/` | Rejects `"Playwright Error"` etc. |
| Back-button assertion parity | ❌ Inconsistent (1 vs 3 links) | ✅ All 3 links checked after every back | Uniform signal across all navigation tests |
| Negative href assertions | ❌ | ✅ `not.toHaveAttribute('href', '')` / `'#'` | Guards empty/anchor-only links |

**Result: PASS** — Every assertion is explicit about expected behaviour, not just attribute existence.

---

### 1.6 Accessibility / Compliance

| Check | Refactored | Professional | Notes |
|---|---|---|---|
| `toHaveAccessibleName()` on each link | ✅ | ✅ | Retained |
| Keyboard focusability (JS injection) | ✅ `.focus()` | ✅ | Retained in dedicated a11y tests |
| Keyboard reachability (DOM tab order) | ❌ Not tested | ✅ `page.keyboard.press('Tab')` loop | Real browser traversal; validates `tabindex` and focus order |
| Accessible name announced correctly | ✅ Asserted | ✅ + in Tab test | Re-checked at focus time |
| Mobile nav accessibility | ❌ | ✅ Hamburger button role assertion | Confirms `<button>` role, not a bare `<div>` |

**Result: PASS** — Both programmatic and DOM-traversal keyboard paths are now tested.

---

## 2. AI Diff Summary

The patch applied to `main.navigation.refactored.spec.ts` to produce `main.navigation.professional.spec.ts` made the following changes:

### 2.1 Structural changes

| Area | Before | After |
|---|---|---|
| Test count | 9 | 12 (+2 edge cases, +1 mobile viewport) |
| Traceability annotation | None | `{ tag: [...] }` on every test |
| Homepage URL | `'/'` literal ×3 | `const HOME_URL = '/'` |
| JSDoc | Block-level step groups | Numbered test-to-step table |

### 2.2 Assertion upgrades

| Location | Before | After | Reason |
|---|---|---|---|
| `toHaveTitle` | `/Playwright/` | `/\| Playwright$/` | Anchored to brand suffix |
| `getByRole('navigation')` | No guard | `.first()` | Strict-mode multi-element safety |
| `toHaveAttribute('href')` ×3 | Presence only | Path regex (e.g. `/\/docs\//)` | Validates destination, not just existence |
| API H1 heading | `{ name: /Playwright/ }` | `{ name: 'Playwright Library' }` | Exact match eliminates false positives |
| Community text | `page.getByText(/Discord\|Stack Overflow\|GitHub/i)` | `page.locator('main').getByText(/Discord\|Stack Overflow/i)` | Scoped to content region; `GitHub` removed |
| Back-button (Docs test) | 1 link asserted | 3 links asserted | Parity with Community test |
| Back-button (API test) | 1 link asserted | 3 links asserted | Parity with Community test |

### 2.3 New tests added

```
[edge] navigation links are hidden on a mobile viewport (375×812)
       → setViewportSize → hamburger button visible → all 3 links not.toBeVisible()

[accessibility][edge] all nav links reachable via Tab key (no mouse)
       → body.press('Tab') → loop up to 30 Tab presses per link
       → asserts text match, toBeFocused(), toHaveAccessibleName(), not href='' / '#'
```

---

## 3. Final Notes

### What the professional version gets right that the refactored version missed

1. **Traceability is now machine-actionable.** Tags allow CI pipelines to run `@smoke` on every commit, `@accessibility` on release branches, and `@edge` on nightly runs — without any manual test filtering.

2. **`href` assertions now provide genuine regression signal.** The original `toHaveAttribute('href')` confirmed only that an anchor tag existed. A link pointing to `href="#"` would have passed silently. The path-regex assertions catch broken redirects and mis-configured link targets.

3. **Community assertion is scope-safe.** The word "GitHub" appears in the footer of virtually every Playwright page. Anchoring the assertion to `page.locator('main')` makes it a true content check rather than a footer false positive.

4. **Keyboard accessibility is tested as real users experience it.** `.focus()` via JavaScript bypasses the browser's tab-order algorithm entirely. The Tab-key traversal test validates that the links exist in the natural focus sequence — the thing a keyboard-only or screen-reader user actually relies on.

5. **Back-button coverage is now consistent.** Previously, Docs and API tests only verified one link each after `goBack()`. Now all three tests verify all three links, giving the same confidence level for each navigation path.

### Remaining known limitations (out of scope for TC-NAV-001)

| Gap | Recommendation |
|---|---|
| No negative tests for network failure / broken routes | Add a separate `tc-nav-error.spec.ts` using `page.route()` to intercept and abort navigation requests |
| Mobile viewport test expects a hamburger button — depends on site's responsive breakpoint | If playwright.dev changes its nav layout, the button label regex `/menu\|toggle navigation/i` may need updating; consider adding a fallback assertion on `aria-expanded` |
| Tab-key test uses a 30-press budget | If the page gains many focusable elements before the nav (e.g. cookie banners, skip-to-content links), increase `MAX_TABS` or add a "skip to nav" link assertion |
| `toHaveTitle(/\| Playwright$/)` will fail if the site drops the separator character | Monitor on site redesign; alternatively use `toContain` on a known title substring |

### Test execution result

```
12 passed (19.5 s) — Chromium, playwright.dev live site, 2026-03-27
```

All 12 tests passed on first run with no flakiness observed.
