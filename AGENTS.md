# AGENTS.md

## Cursor Cloud specific instructions

This is a **Playwright test automation project** (`testpwai`) that tests the public [SauceDemo](https://www.saucedemo.com) e-commerce demo site. There is no local application server — all tests hit the external site over the internet.

### Running tests

- `npm test` — runs all tests (including `tests/example.spec.js` which hits playwright.dev)
- `npm run test:saucedemo` — runs only the SauceDemo test suite (login, inventory, cart, checkout, logout)
- `npm run test:headed` — runs tests with a visible browser window

### Key notes

- Tests use the **Page Object Model** pattern; page objects live in `tests/pages/` and shared helpers/constants in `tests/support/saucedemo-helpers.js`.
- Only the **Chromium** project is active in `playwright.config.js`; Firefox and WebKit are commented out.
- Workers are set to `1` (sequential execution) for both local and CI.
- Internet access to `https://www.saucedemo.com` is required — tests will fail without it.
- Test credentials are hardcoded in `tests/support/saucedemo-helpers.js` (user: `standard_user`, password: `secret_sauce`).
- HTML reports are generated in `playwright-report/` after each run; open with `npx playwright show-report`.
