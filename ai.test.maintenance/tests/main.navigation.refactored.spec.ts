/**
 * SUPERSEDED — this intermediate refactored file has been consolidated into:
 *   tests/main.navigation.professional.spec.ts
 *
 * Kept as a historical reference (see docs/suite-maintenance-summary.md).
 *
 * Remaining weaknesses vs. the professional spec:
 *   1. toHaveAttribute('href') — presence-only; target path not verified
 *   2. Community getByText() not scoped to <main> — can match footer/header
 *   3. No test tags (@smoke/@accessibility/@edge) — can't filter CI runs
 *   4. goBack() only checks one link visible, not all three
 *   5. API heading regex /Playwright/ — too broad; matches any Playwright page H1
 *   6. No edge cases (mobile viewport, keyboard Tab-order)
 */
import { test } from '@playwright/test';

// Entire suite is skipped; canonical coverage lives in main.navigation.professional.spec.ts
test.describe.skip('TC-NAV-001 (REFACTORED – superseded)', () => {
  test('placeholder – see main.navigation.professional.spec.ts', () => {});
});
