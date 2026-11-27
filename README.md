# Playwright E2E Tests: Sauce Demo

[![Playwright tests](https://github.com/mahmouuddsalem-lang/playwright-e2e-saucedemo/actions/workflows/playwright.yml/badge.svg)](https://github.com/mahmouuddsalem-lang/playwright-e2e-saucedemo/actions/workflows/playwright.yml)

End-to-end test suite for [Sauce Demo](https://www.saucedemo.com), a public practice shop, written with **Playwright** and **TypeScript** using the **Page Object Model**.

It covers the flows a real customer depends on (logging in, browsing, building a cart, and checking out) and runs automatically on every push through GitHub Actions on desktop Chrome, desktop Firefox and a mobile viewport.

## What is tested

| Area | Scenarios |
|---|---|
| **Login** | Valid login · locked-out user · wrong credentials · empty username · empty password · direct URL access without a session |
| **Inventory** | Sort by price (low→high, high→low) · sort by name (Z→A) · cart badge count on add/remove · cart persists after reload |
| **Checkout** | Full purchase of two items · subtotal, tax and total are calculated correctly · each required field (first name, last name, postal code) blocks checkout when empty · removing an item from the cart |

17 scenarios × 3 browser/device projects = **51 test runs** per pipeline.

## Project structure

```
pages/              Page Objects: one class per screen, locators and actions in one place
  LoginPage.ts
  InventoryPage.ts
  CartPage.ts
  CheckoutPage.ts
fixtures/
  pages.ts          Custom fixtures: page objects plus a ready "loggedIn" state
  test-data.ts      Users, customer details and products used by the tests
tests/              Specs, grouped by feature
.github/workflows/  CI pipeline (type check → install browsers → run tests → upload report)
playwright.config.ts
```

## Design choices

- **Page Object Model.** Tests read like user stories; if a selector changes, it is fixed in one file.
- **Stable selectors.** `data-test` attributes via `getByTestId`, not brittle CSS paths.
- **Fixtures over copy-paste.** The `loggedIn` fixture gives each test a fresh, logged-in session.
- **Real assertions.** Sorting is checked against the actual list order, and totals are checked with arithmetic, not just "the page loaded".
- **Negative paths too.** Error messages and blocked actions are asserted, not only the happy path.
- **Debuggable failures.** Screenshot, video and trace are kept for any failed test; the HTML report is uploaded as a CI artifact.

## Run it locally

```bash
npm ci
npx playwright install
npm test                 # all projects, headless
npm run test:chromium    # Chrome only
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

## Author

**Mahmoud Salem**, QA Tester (manual, regression and Playwright automation).
