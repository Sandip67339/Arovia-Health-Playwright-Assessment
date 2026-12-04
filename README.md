# Arovia Health – Playwright QA Assessment

## Project Overview
This project contains automated UI tests for the SauceDemo e-commerce application using Playwright and TypeScript.

## Tools Used
- Playwright
- TypeScript
- Node.js
- Visual Studio Code

## Test Scenarios
1. Verify successful login with valid credentials.
2. Verify that locked-out users cannot log in.
3. Verify that unauthenticated users cannot access the inventory page.
4. Verify that users can add two products to the shopping cart.
5. Verify successful logout.

## How to Run

Install dependencies:

```bash
npm install
```

Install Playwright browser:

```bash
npx playwright install chromium
```

Run tests:

```bash
npx playwright test
```

View HTML report:

```bash
npx playwright show-report
```

## Test Results
All five automated test cases passed during execution.

## Repository
https://github.com/Sandip67339/Arovia-Health-Playwright-Assessment