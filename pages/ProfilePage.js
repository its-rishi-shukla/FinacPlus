class ProfilePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    this.page = page;
    this.userNameValue = page.locator('#userName-value');
    this.logoutBtn = page.getByRole('button', { name: 'Logout' });
  }

  async getUsername() {
    await this.userNameValue.waitFor({ state: 'visible' });
    return await this.userNameValue.textContent();
  }

  async isLogoutButtonVisible() {
    await this.logoutBtn.waitFor({ state: 'visible' });
    return await this.logoutBtn.isVisible();
  }

  async clickLogout() {
    await this.logoutBtn.click();
  }
  async clickGoToBookStore() {
    const goToBookStoreBtn = this.page.getByRole('button', { name: 'Go To Book Store' });
    await goToBookStoreBtn.waitFor({ state: 'visible' });
    await goToBookStoreBtn.click();
  }
}

module.exports = { ProfilePage };
