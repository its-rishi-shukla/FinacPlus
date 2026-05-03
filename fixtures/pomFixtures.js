const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ProfilePage } = require('../pages/ProfilePage');
const { BooksPage } = require('../pages/BooksPage');

// Extend standard test feature with our POM fixtures
const test = base.test.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  booksPage: async ({ page }, use) => {
    await use(new BooksPage(page));
  }
});

module.exports = { test, expect: base.expect };
