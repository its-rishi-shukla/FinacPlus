const { test, expect } = require('../fixtures/pomFixtures');
const fs = require('fs');
const path = require('path');
const ENV = require('../env');
const commondata = require('../commondata');
const logger = require('../utils/logger');

test.describe('DemoQA UI Automation', () => {

  test('Complete book search flow @ui', async ({ page, loginPage, profilePage, booksPage }) => {
    try {
      await test.step('Navigate to DemoQA Login and authenticate', async () => {
        logger.info('Navigating to login page');
        await loginPage.navigate();
        logger.info('Logging in with credentials');
        await loginPage.login(ENV.USERNAME, ENV.PASSWORD);
      });

      await test.step('Validate username and logout button after login', async () => {
        logger.info('Validating username');
        const username = await profilePage.getUsername();
        expect(username).toBe(ENV.USERNAME);
        logger.info('Validating logout button');
        const isLogoutVisible = await profilePage.isLogoutButtonVisible();
        expect(isLogoutVisible).toBeTruthy();
      });

      await test.step('Navigate to Books Store and search for book', async () => {
        logger.info('Navigating to books store from profile page');
        await profilePage.clickGoToBookStore();
        const searchString = ENV.SEARCH_BOOK;
        logger.info(`Searching for book: ${searchString}`);
        await booksPage.searchBook(searchString);
      });

      await test.step('Validate search results and extract book details', async () => {
        logger.info('Validating search results');
        const searchString = ENV.SEARCH_BOOK;
        const bookDetails = await booksPage.getBookDetails(searchString);
        
        // Assertions based on test-1.spec.ts scenario
        expect(bookDetails.title).toBe(searchString);
        expect(bookDetails.author).toBe('Addy Osmani');
        expect(bookDetails.publisher).toBe("O'Reilly Media");

        const outputFilePath = path.join(__dirname, '..', 'book_details.txt');
        const content = `Title: ${bookDetails.title}\nAuthor: ${bookDetails.author}\nPublisher: ${bookDetails.publisher}\n`;
        fs.writeFileSync(outputFilePath, content);
        logger.info(`Saved book details to ${outputFilePath}`);
      });

      await test.step('Logout from the application', async () => {
        logger.info('Logging out');
        const logoutButton = page.getByRole('button', { name: 'Log out' }).or(page.locator('#submit').filter({ hasText: 'Log out' })).or(page.getByRole('button', { name: 'Logout' })).first();
        await logoutButton.waitFor({ state: 'visible' });
        await logoutButton.click();
        logger.info('Logout successful');
      });
    } catch (error) {
      logger.error('UI Test failed', error);
      throw error;
    }
  });

});
