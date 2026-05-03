const commondata = require('../commondata');

class BooksPage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('#searchBox');
    this.rows = page.locator('tr');
  }

  async navigate() {
    await this.page.goto('/books');
  }

  async searchBook(title) {
    await this.searchBox.waitFor({ state: 'visible' });
    await this.searchBox.fill(title);
    // Give table a moment to filter
    await this.page.waitForTimeout(commondata.TIMEOUT_SEARCH);
  }

  async getBookDetails(title) {
    // Target the book link using getByRole
    const bookLink = this.page.getByRole('link', { name: title });
    await bookLink.waitFor({ state: 'visible' });

    // Navigate to the parent row
    const row = this.page.locator('tr').filter({ has: bookLink });
    
    // Target the author and publisher using getByRole('cell')
    // In this table: Image (0), Title (1), Author (2), Publisher (3)
    const authorCell = row.getByRole('cell').nth(2);
    const publisherCell = row.getByRole('cell').nth(3);

    const bookTitle = await bookLink.textContent();
    const author = await authorCell.textContent();
    const publisher = await publisherCell.textContent();

    return {
      title: bookTitle ? bookTitle.trim() : null,
      author: author ? author.trim() : null,
      publisher: publisher ? publisher.trim() : null
    };
  }
}

module.exports = { BooksPage };
