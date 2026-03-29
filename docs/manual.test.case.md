**Manual Test Case: Main Page Navigation Buttons**

---

**Test Case ID:** TC-NAV-001
**Title:** Verify navigation buttons (Docs, API, Community) are displayed and functional on the main page
**Priority:** High

---

**Preconditions:**
- Browser: Latest stable version of Chromium, Firefox, or WebKit
- URL: `https://playwright.dev`
- Initial State: Browser is open with no prior session; the Playwright homepage is fully loaded
- Network: Stable internet connection
- No browser extensions that may interfere with page rendering

---

| Step | Action | Expected Result |
|------|--------|-----------------|
| 1 | Open the browser and navigate to `https://playwright.dev` | The Playwright homepage loads fully with no errors; page title is visible and the navigation bar is rendered |
| 2 | Inspect the top navigation bar visually | A horizontal navigation bar is present at the top of the page containing multiple navigation items |
| 3 | Locate the **Docs** navigation button in the top navigation bar | A navigation button labeled exactly **"Docs"** is visible and present in the navigation bar |
| 4 | Verify the label of the **Docs** button | The button text reads exactly "Docs" (case-sensitive, no extra whitespace or truncation) |
| 5 | Verify the role and accessibility attribute of the **Docs** button | The element has an appropriate interactive role (e.g., `link` or `button`); it is focusable via keyboard (Tab key) and accessible to screen readers with a meaningful accessible name of "Docs" |
| 6 | Locate the **API** navigation button in the top navigation bar | A navigation button labeled exactly **"API"** is visible and present in the navigation bar |
| 7 | Verify the label of the **API** button | The button text reads exactly "API" (case-sensitive, no extra whitespace or truncation) |
| 8 | Verify the role and accessibility attribute of the **API** button | The element has an appropriate interactive role (e.g., `link` or `button`); it is focusable via keyboard (Tab key) and accessible to screen readers with a meaningful accessible name of "API" |
| 9 | Locate the **Community** navigation button in the top navigation bar | A navigation button labeled exactly **"Community"** is visible and present in the navigation bar |
| 10 | Verify the label of the **Community** button | The button text reads exactly "Community" (case-sensitive, no extra whitespace or truncation) |
| 11 | Verify the role and accessibility attribute of the **Community** button | The element has an appropriate interactive role (e.g., `link` or `button`); it is focusable via keyboard (Tab key) and accessible to screen readers with a meaningful accessible name of "Community" |
| 12 | Click the **Docs** navigation button | The browser navigates to the Playwright documentation page; the URL changes to a path under `https://playwright.dev/docs/` and the page content reflects documentation material |
| 13 | Navigate back to `https://playwright.dev` using the browser back button | The Playwright homepage is displayed again with the navigation bar intact |
| 14 | Click the **API** navigation button | The browser navigates to the Playwright API reference page; the URL changes to a path under `https://playwright.dev/docs/api/` and the page content reflects API reference material |
| 15 | Navigate back to `https://playwright.dev` using the browser back button | The Playwright homepage is displayed again with the navigation bar intact |
| 16 | Click the **Community** navigation button | The browser navigates to the Playwright community page; the URL changes to the expected community path and the page content reflects community resources (e.g., Discord, Stack Overflow, GitHub) |
| 17 | Navigate back to `https://playwright.dev` using the browser back button | The Playwright homepage is displayed again with all three navigation buttons (Docs, API, Community) visible and intact |

---

**Pass Criteria:** All 17 steps produce the expected results described above.
**Fail Criteria:** Any navigation button is missing, mislabeled, inaccessible, non-clickable, or leads to an incorrect page.