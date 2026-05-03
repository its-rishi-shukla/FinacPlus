const { defineConfig, devices } = require('@playwright/test');
const ENV = require('./env');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: {
    timeout: 10000
  },
  fullyParallel: true,
  reporter: 'html',
  use: {
    baseURL: ENV.UI_BASE_URL,
    trace: 'on-first-retry',
    headless: false,
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
