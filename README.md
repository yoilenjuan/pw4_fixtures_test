# Playwright Fixtures & Test Contexts Exercise

A learning project that practices Playwright fixtures, browser contexts, and Page Objects using the [ExpandTesting](https://practice.expandtesting.com/) practice site.

## Prerequisites

- Node.js 18 or later
- npm (comes with Node.js)
- VS Code (recommended)

## Setup

Install dependencies and Playwright browsers:

```bash
npm install
npx playwright install chromium
```

## Available Scripts

| Command | Description |
|---|---|
| `npm test` | Run all tests |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |
| `npm run show-report` | Serve the HTML test report |

## VS Code Terminal

This workspace is configured to use **Command Prompt** as the default integrated terminal. This avoids PowerShell script-execution restrictions that block `npm` on some Windows setups.

If you prefer to keep using PowerShell, run once:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force
```

## Project Structure

```text
├── .auth/                          # Generated storage state (gitignored)
├── .vscode/                        # VS Code workspace settings
├── fixtures/                       # Playwright fixtures
│   ├── ad-blocker.ts
│   ├── auth.fixture.ts
│   ├── homePage.fixture.ts
│   ├── loggedIn.fixture.ts
│   └── pages.fixture.ts
├── pages/                          # Page Objects
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   └── SecureAreaPage.ts
├── tests/                          # Test specs
├── eslint.config.mjs
├── playwright.config.ts
├── REFLECTION.md
└── tsconfig.json
```

## Application Under Test

- Login page: https://practice.expandtesting.com/login
- Secure area: https://practice.expandtesting.com/secure
- Credentials:
  - username: `practice`
  - password: `SuperSecretPassword!`

## Notes

- The `.auth/` folder is gitignored because it contains session cookies generated during tests.
- `storageState` is used in a worker-scoped fixture so the login UI flow runs only once per worker.
