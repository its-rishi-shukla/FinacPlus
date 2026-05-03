# FinacPlus Automation Framework

This framework is a robust, scalable, and highly maintainable test automation solution built using **Playwright** and **Node.js**. It is designed to handle both UI and API testing scenarios seamlessly.

## 🌟 Key Features

- **Unified Framework:** Supports both UI (Frontend) and API (Backend) test automation within a single repository.
- **Page Object Model (POM):** UI tests are structured using the POM design pattern, ensuring better maintainability and reusability of UI element locators and action methods.
- **Custom Fixtures:** Extends Playwright's base test to include custom fixtures, cleanly injecting Page Objects and configurations into the tests.
- **Dynamic Environment Configuration:** Centralized environment management using `env.js` alongside specific configuration files (`UI.env.js`, `API.env.js`). Environment variables are handled effectively via `cross-env`.
- **Parallel Execution:** Fully configured for parallel execution to reduce the overall test execution time.
- **Tagging:** Tests are tagged (e.g., `@ui`, `@api`) to allow targeted execution.

## 📂 Project Structure

```
FinacPlus/
├── tests/                  # Contains all test specification files (api.spec.js, ui.spec.js)
├── pages/                  # Page Object Model (POM) classes for UI views
├── fixtures/               # Playwright custom fixtures for POM instantiation and setup
├── utils/                  # Utility functions and helper modules
├── payloads/               # JSON payloads for API requests
├── node_modules/           # Project dependencies
├── API.env.js              # Environment variables specific to API testing
├── UI.env.js               # Environment variables specific to UI testing
├── env.js                  # Core environment loader based on the test run type
├── playwright.config.js    # Global Playwright configuration
├── package.json            # Project configuration and script commands
└── package-lock.json       # Dependency lock file
```

## ⚙️ Prerequisites

To set up and run this framework, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher is recommended)
- `npm` (comes with Node.js)

## 🚀 Installation & Setup

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone https://github.com/its-rishi-shukla/FinacPlus.git
   cd FinacPlus
   ```

2. **Install project dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

## 🧪 Test Execution

The framework provides easy-to-use NPM scripts for running specific sets of tests. 

### Running UI Tests
To execute all UI tests (tests tagged with `@ui`):
```bash
npm run test:ui
```
*Note: UI tests are configured to run against `https://demoqa.com` as defined in `UI.env.js`.*

### Running API Tests
To execute all API tests (tests tagged with `@api`):
```bash
npm run test:api
```
*Note: API tests are configured to run against `https://reqres.in` as defined in `API.env.js`.*

### Running All Tests
To run both UI and API tests together using the default Playwright test runner:
```bash
npm run test
```

## 📊 Viewing Test Reports

Playwright comes with an excellent built-in HTML reporter. After running your tests, you can view the report by running:

```bash
npx playwright show-report
```

## 💡 Architecture Details

### Environment Management
The file `env.js` acts as an environment loader. Depending on the `ENV` variable passed via the NPM script (handled smoothly by `cross-env`), it loads configurations from either `UI.env.js`, `API.env.js`, or both. This allows test data like `UI_BASE_URL` or `API_KEY` to remain isolated and manageable.

### Page Object Model & Fixtures
Instead of manually instantiating Page classes in every test script, the framework uses Playwright custom fixtures located in the `fixtures/` directory. This keeps the test files (`tests/ui.spec.js`) clean, highly readable, and focused entirely on test logic rather than setup.
