const { test, expect } = require('@playwright/test');
const env = require('../config/env.config');

const LoginPage = require('../pages/LoginPage');
const landingPage = require('../pages/landingPage');
const BookStorePage = require('../pages/BookStorePage');
const { writeBookDetails } = require('../utils/fileWriter');

test('DemoQA Book Store Application Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const landingPage = new landingPage(page);
  const bookStorePage = new BookStorePage(page);

  await page.goto('/');

  await landingPage.openBookStoreApplication();

  await loginPage.login(env.username, env.password);

  await bookStorePage.navigateToBookStoreTab();

  await bookStorePage.searchforBook('Learning JavaScript Design Patterns');
  expect(await bookStorePage.validateBookInSearchResults()).toBeTruthy();

  const BookDetails = await bookStorePage.printBookDetails();

  writeBookDetails(BookDetails);

  await BookStorePage.logout();
  
});
