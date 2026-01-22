class landingPage {
  constructor(page) {
    this.page = page;
    this.bookStoreButton = page.locator('//h5[text()[normalize-space() = "Book Store Application"]]');

  }

  async openBookStoreApplication(){
    await this.bookStoreButton.click();
  }
}

module.exports = landingPage;
