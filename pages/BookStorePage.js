class BookStorePage {
  constructor(page) {
    this.page = page;
    this.logoutButton = page.getByRole('button', { name: 'Log out' });
    this.bookStoreTab = page.getByText('Book Store', { exact: true })
    this.searchBox = page.getByRole('textbox', { name: 'Type to search' });
    this.bookSearchResult = page.getByText('Learning JavaScript Design Patterns', { exact: true });
    this.bookTitle = page.locator('//a[text()[normalize-space() = "Learning JavaScript Design Patterns"]]');
    this.bookAuthor = page.locator("//div[normalize-space()='Addy Osmani']");
    this.bookPublisher = page.getByText("O'Reilly Media", { exact: true });
  }

  async navigateToBookStoreTab(){
    await this.bookStoreTab.click();
  }

  async searchforBook(bookName) {
    await this.searchBox.fill(bookName);
  }

  async validateBookInSearchResults(){
    await this.bookSearchResult.waitFor();
    return await this.bookSearchResult.isVisible();
  }

  async printBookDetails(){
    return {
        bookTitle : await this.bookTitle.textContent(),
        bookAuthor : await this.bookAuthor.textContent(),
        bookPublisher : await this.bookPublisher.textContent(),
    };
  }

  async openBook() {
    await this.bookLink.click();
  }

  async logout() {
    await this.logoutButton.click();
 }
}

module.exports = BookStorePage;
