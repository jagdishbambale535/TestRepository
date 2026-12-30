# Repository overview

This is a JavaScript Playwright Test repository for browser and API automation. Specs live under `tests/`; custom fixtures live under `utils/`; reusable page objects live under `PageObjects/`; JSON test data is under `testData/`. There is no application source or local server to build.

The Playwright configuration is `playwright.config.js`. It sets `testDir` to `./tests`, Chromium as the browser, headless mode, a 80-second test timeout, a 10-second expect timeout, HTML reporting, zero retries, screenshots on, and trace on. The web/mobile projects are currently commented out.

The suite contains examples of UI flows, API calls, network interception, authentication storage state, custom fixtures, visual snapshots, and Allure result generation. Several specs are exercises/demos and depend on public Rahul Shetty Academy or EventHub demo endpoints. Credentials and payloads are frequently embedded in specs, fixtures, or `testData/`.

# Install and run

```powershell
npm ci
npx playwright install --with-deps
npx playwright test
```

On a workstation, install only the required browser rather than all browsers when appropriate:

```powershell
npx playwright install chromium
```

Run one spec:

```powershell
npx playwright test tests/Practice1.spec.js
```

Run one test by title:

```powershell
npx playwright test tests/API_Part1.spec.js --grep "Verify login with valid credentials"
```

Useful variants:

```powershell
npx playwright test tests/networkIntercept.spec.js --headed
npx playwright test tests/25nov26.spec.js --update-snapshots
npx playwright test --ui
npx playwright test --debug
npx playwright show-report
```

Package scripts:

- `npm run cars` runs `tests/Cars.spec.js`.
- `npm run regression` is currently stale: it references `tests/Assignment2.spec.js`, which does not exist.

GitHub Actions runs `npm ci`, installs Playwright browsers with system dependencies, runs the full `npx playwright test` suite, and uploads `playwright-report/` as an artifact. Generated reports and test artifacts are ignored by Git.

There is no configured lint script or lint configuration.

# Architecture and conventions

- Most specs use CommonJS:

  ```js
  const { test, expect } = require('@playwright/test');
  ```

  A few specs use ES module `import` syntax; preserve the style in the file being changed. `playwright.config.js` also uses an ES import but exports with `module.exports`.

- Page interactions should use Playwright locators and role-based locators where practical. Existing repository code uses CSS selectors heavily; retain that pattern only when it is the clearest or most stable match for the target demo page.

- Custom fixtures are Playwright `test.extend()` bases in `utils/*.js`. Specs consume them by importing `customtest`, `customFixture`, or `customEvent` and call that exported function instead of `test(...)`. Fixture names become test callback parameters (for example `authinticatedPage`, `loginPage`, `createOrder`).

  `await use(value)` exposes the fixture to the spec. Browser/context cleanup belongs after `await use(...)`.

- Reusable page objects such as `PageObjects/LoginPage.js` are constructor-based classes that store locators and expose async methods. Import them with `require('../PageObjects/LoginPage')` from `tests/`.

- API setup and browser setup are commonly split into `test.beforeAll` or request fixtures. For API tests, use the Playwright `request` fixture or `@playwright/test` request context; for authenticated flows, reuse a saved storage state or create it in `beforeAll`.

- Storage-state files are JSON fixtures at the repository root (`storageState1.json`, `storageState2.json`, `storageStateEventHub.json`). Specs create or load them by path.

- JSON test data is loaded directly with `require(...)` or parsed through `JSON.parse(JSON.stringify(require(...)))` in existing specs. Keep data files under `testData/`.

- Network interception specs route an API URL and return a synthetic `json` body with `route.fulfill(...)`. Mock only the request under test and keep mock payloads near the spec or fixture.

- Visual snapshots are stored beside their specs in `*-snapshots/`; snapshot baselines include the platform suffix, for example `landing-win32.png`. Update baselines only on the intended platform and review the image diff.

- Screenshots written by specs use paths such as `NoOrders.png` and `ss1.png` at the repository root; Playwright's configured screenshot capture for failures/runs also produces report/test-results artifacts.

- The suite contains interactive pause calls (`page.pause()`) and debug-only behavior in many examples. Do not assume every demo spec is a deterministic CI test.

- The nested `tests/TestRepository/` directory contains duplicate or older training specs. Check whether a change belongs in the top-level spec or the nested copy; normal Playwright discovery includes nested specs under `testDir`.

- Do not add real secrets or replace existing demo credentials in unrelated changes. `.env` is ignored, and `.playwright-cli/` is ignored because Playwright CLI state can contain authentication data.
