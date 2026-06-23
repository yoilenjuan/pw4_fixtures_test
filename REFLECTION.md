# Reflection — Fixtures and Test Contexts in Playwright

This document answers the exercise reflection questions.

---

## Part 1 — Page Object Fixtures

### What code disappeared from the test after using Page Object fixtures?

The manual creation of Page Objects and the repetition of selectors disappeared. The test no longer needs to write:

```ts
const loginPage = new LoginPage(page);
const secureAreaPage = new SecureAreaPage(page);
```

Playwright injects the instances automatically through the test arguments.

### What still stays visible in the test?

The business flow and assertions remain visible:

- Navigate to the login page.
- Enter credentials.
- Verify the success message.
- Log out.
- Verify the logout message.

High-level actions such as `loginPage.login(...)` read as scenario steps, while implementation details (selectors, `fill`, `click`) stay encapsulated.

---

## Part 2 — Fixture Depending on Another Fixture

### What setup is hidden by this fixture?

The `loggedInSecureAreaPage` fixture hides:

1. Navigating to `/login`.
2. Filling in the username and password.
3. Submitting the form.
4. Building and returning a `SecureAreaPage` already in authenticated state.

### Is this acceptable here?

Yes, it is acceptable when the test's goal is **not** to verify login itself, but to test behavior inside the secure area once authenticated.

### When would this be a bad idea?

It would be a bad idea when the test's purpose is to validate the login flow: valid/invalid credentials, error messages, redirects, etc. In those cases, login should not be hidden in a fixture; it must be explicit in the test.

---

## Part 3 — `loggedInPage` Fixture

### What is the difference between `loggedInPage` and `loggedInSecureAreaPage`?

- `loggedInPage` returns a raw Playwright `Page` object that is already authenticated.
- `loggedInSecureAreaPage` returns a Page Object (`SecureAreaPage`) that semantically represents the secure area.

### Which one gives more abstraction?

`loggedInSecureAreaPage`, because the test works with business concepts (`heading`, `logoutButton`, `getMessage`) instead of raw selectors.

### Which one is more flexible?

`loggedInPage`, because a raw `Page` lets you interact with any part of the site once logged in. The Page Object intentionally limits the API to the secure area.

---

## Part 4 — Worker-scoped `storageState` Fixture

### Why do we close the context?

Because we created it manually with `browser.newContext()`. Playwright will not close it automatically; if we do not, resources (context, page, cookies, listeners) remain open, which can cause memory leaks or hanging tests.

### Why should `storageState` not be committed?

The file may contain cookies, session tokens, `localStorage`, or other authentication-sensitive data. Committing it exposes session information and makes tests dependent on locally generated state.

### Why is this fixture worker-scoped?

Login is an expensive operation that can be reused across all tests running in the same worker. By using `scope: 'worker'`, Playwright runs the fixture once per worker, saves the `storageState`, and shares it among tests in that worker, saving time.

---

## Part 5 — Browser Context Isolation

### Why is Context B not logged in even though Context A logged in before?

Because each `BrowserContext` is an **independent bag of cookies, `localStorage`, cache, and session**. Playwright does not share authentication state between contexts unless a `storageState` is explicitly passed. This is exactly what we leverage to test isolated scenarios and run tests in parallel.

---

## Bonus 1 — Comparing Login Strategies

### Which one is more readable?

- For a **login test**, the UI option is more readable because it shows step by step what is being validated.
- For a **test that only needs to be logged in**, `storageState` is more readable because it removes form noise and focuses on the real scenario.

### Which one is faster?

`storageState` is faster: it avoids navigating through the UI, filling fields, and waiting for redirects. It simply opens a context with the saved cookies.

### Which one should be used for a login test?

The UI, because the purpose of the test is to verify that login works.

### Which one should be used when login is only setup?

`storageState`, because login is not what we want to test; we only need the authenticated state.

---

## Bonus 2 — Teardown Logging

### When does code before `use()` run?

Before the test, as fixture **setup**.

### When does code after `use()` run?

After the test finishes (and after any fixtures that depend on it are torn down), as fixture **teardown**.

`await use(value)` is the hand-off point that delivers the value to the test and, at the same time, pauses fixture execution until the test ends so cleanup can run.

---

## Bonus 3 — Negative Login

### Why should this test not use the `loggedInPage` fixture?

Because the test's goal is to verify login behavior with invalid credentials. If we used `loggedInPage`, a successful login would run automatically during setup and we would never test the negative case. Login fixtures should be reserved for tests where authentication is a prerequisite, not the subject under test.

---

## Final Reflection

### What is the biggest difference between `beforeEach` and a fixture?

`beforeEach` is a global (or per-file) hook that runs for every test regardless of whether they need it. It has no automatic per-value teardown mechanism and encourages shared state.

A fixture is:

- **Composable**: a fixture can depend on other fixtures.
- **Lazily injected**: it only runs if the test requests it.
- **Scoped**: it can be `test` or `worker` scoped.
- **Includes teardown**: thanks to `await use(value)`.

### What does `await use(value)` do?

It delivers `value` to the test, pauses fixture execution until the test (and its dependent fixtures) finish, and then resumes execution to perform cleanup.

### When would you choose a test-scoped fixture?

When each test needs a fresh, independent instance — for example a newly created Page Object, a clean page, or mutable test data.

### When would you choose a worker-scoped fixture?

When setup is expensive and can be safely shared across tests in the same worker — for example authentication via `storageState`, database connections, or stable external services.

### Why is browser context isolation important?

It guarantees that each test works with a clean session, without cookies, `localStorage`, or cache from one test affecting another. This enables safe parallel execution and reproduces real conditions for distinct users.
