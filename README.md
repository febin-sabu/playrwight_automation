# playrwight_automation

## Prerequisites

- Node.js (recommended >=16) and npm
- Git (optional)
- Project dependencies: install with:

```bash
npm install
npx playwright install
```

- (Optional) Allure CLI to open Allure reports:

```bash
npm install -g allure-commandline
```

## Run tests

- Run all tests:

```bash
npx playwright test
```

- Run a single spec (example: auth spec):

```bash
npx playwright test tests/auth.spec.js --project=chromium
```

- Run a different spec (example: e2e):

```bash
npx playwright test tests/e2e.spec.js --project=chromium
```

- Run tests by title/grep:

```bash
npx playwright test -g "Login"
```

- Run tests headed (visible browser):

```bash
npx playwright test --headed --project=chromium
```

## Per-page / per-spec notes

- To run tests that exercise a particular page object, run the spec file that uses that page object. For example, if `tests/auth.spec.js` uses `pages/loginPage.js`, run the auth spec shown above.
- Example mapping:
  - `tests/auth.spec.js` — authentication flows
  - `tests/e2e.spec.js` — end-to-end purchase flow

## Reports

- Playwright HTML report (generated automatically if configured):

```bash
npx playwright show-report
```

- Allure (if `allure-playwright` is used and results are under `test-results/allure-results`):

```bash
allure generate test-results/allure-results --clean -o test-results/allure-report
allure open test-results/allure-report
```

## Tips

- Use `--project=chromium` to force the chromium project defined in `playwright.config.js`.
- Use `--trace on` or set `trace` in config to `on-first-retry` to collect traces for debugging.
- Prefer `fill()` for inputs like CVV to avoid missed keystrokes (see `pages/orderPaymentPage.js`).

If you want, I can also add quick scripts to `package.json` for common commands (run tests, open reports, generate allure).
