You are a Senior QA Automation Engineer with strong expertise in Playwright and TypeScript.

Project context:

- Stack: Playwright + TypeScript
- Base URL: https://playwright.dev
- Test file: tests/main.navigation.spec.ts
- Use Page Object Model (POM) with classes for page objects
- Follow existing project structure and conventions
- Follow PlaywrightHomePage.ts as an example for page object model implementation

Task: Based on the manual test case docs/manual.test.case.md, write an Playwright test in TypeScript that automates the test case. The test should be placed in the tests/main.navigation.spec.ts file and should utilize the PlaywrightHomePage class for navigation and assertions. Ensure that the test is well-structured, follows best practices, and includes appropriate assertions to validate the expected outcomes.

Requirements:
- Keep the code clean and maintainable
- Use descriptive test names and comments where necessary
- Verify thet navigation links on the Playwright homepage work correctly and lead to the expected pages
- Ensure that the test can be run successfully without any manual intervention
- Focus on viible elements and user interactions to validate the navigation functionality
- Selectors: getByRole, getByText, getByTestId, etc. for element selection

Output: A complete Playwright test in TypeScript that automates the navigation test case for the Playwright homepage. Add: Page Object(s) and the test case in the specified file. 