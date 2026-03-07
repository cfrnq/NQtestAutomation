# Cloud Agents Starter Skill: Run and Test This Codebase

Use this skill when you are a Cloud agent working in this repository and need to quickly run, debug, or extend the Playwright test suite.

## 1) Fast setup (do this first)

1. Install dependencies:
   - `npm install`
2. Install Playwright browser runtime (Chromium only is enough for this repo):
   - `npx playwright install --with-deps chromium`
3. Confirm tests can resolve the target app:
   - Base URL is `https://www.saucedemo.com` from `playwright.config.js`.
   - There is no local web app to start in this repo.

## 2) Login and session basics

- Primary test credentials (from `tests/support/saucedemo-helpers.js`):
  - Username: `standard_user`
  - Password: `secret_sauce`
- Negative login user:
  - Username: `locked_out_user`
  - Password: `secret_sauce`
- Reusable login helper:
  - `loginAsStandardUser(page)` logs in and asserts inventory page loaded.

## 3) Codebase areas and concrete testing workflows

### A. Login/Auth area

Relevant files:
- `tests/login.spec.js`
- `tests/pages/LoginPage.js`
- `tests/support/saucedemo-helpers.js`

Run only auth coverage:
- `npx playwright test tests/login.spec.js --project=chromium`

What this validates:
- Login page renders.
- Successful login redirect.
- Invalid credential error handling.
- Locked user behavior.

### B. Inventory and Cart area

Relevant files:
- `tests/inventory.spec.js`
- `tests/cart.spec.js`
- `tests/pages/InventoryPage.js`
- `tests/pages/CartPage.js`

Run inventory/cart coverage:
- `npx playwright test tests/inventory.spec.js tests/cart.spec.js --project=chromium`

What this validates:
- Inventory page load and product controls.
- Add/remove cart behavior.
- Cart badge count logic.
- Cart page navigation and checkout button visibility.

### C. Checkout and Logout area

Relevant files:
- `tests/checkout.spec.js`
- `tests/logout.spec.js`
- `tests/pages/CheckoutPage.js`

Run checkout/logout coverage:
- `npx playwright test tests/checkout.spec.js tests/logout.spec.js --project=chromium`

What this validates:
- Checkout step-one form and overview navigation.
- Full checkout completion message.
- Menu logout returning user to login page.

### D. Full regression smoke

Run the project’s curated suite:
- `npm run test:saucedemo`

Use headed mode for interactive debugging:
- `npm run test:headed`

## 4) Feature flags and mocking strategy

This codebase does not expose real feature flags by default. Use Playwright network mocking to simulate flag-like behavior when needed.

Recommended pattern:
- Add `page.route('**/api/flags', ...)` in a `test.beforeEach` for the target spec.
- Fulfill with deterministic JSON for enabled/disabled paths.
- Keep mocked responses local to the spec file so tests stay independent.

If the app under test has no flag endpoint (current SauceDemo flow), use targeted mocking only for unstable external calls and keep core UI flows unmocked.

## 5) Common Cloud-agent workflow

1. Run one narrow spec first (area-focused command above).
2. Fix or add assertions/page-object methods.
3. Re-run the same narrow spec.
4. Run `npm run test:saucedemo` before finalizing.
5. If failures are environment-related, capture exact command + output in your handoff.

## 6) How to keep this skill updated

Whenever new runbook knowledge is discovered, update this skill in the same PR:

- Add new command snippets under the matching area section.
- Record any new credentials/test-data setup rules.
- Add new mocking/feature-flag tricks under section 4.
- Add one short troubleshooting bullet if a failure mode repeats across agents.
- Keep instructions minimal and executable (copy/paste ready).
