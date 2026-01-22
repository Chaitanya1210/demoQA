class LoginPage {
  constructor(page) {
    this.page = page;
    this.loginButton = page.page.getByRole('button', { name: 'Login' });
    this.usernameInput = page.page.getByRole('textbox', { name: 'UserName' });
    this.passwordInput = page.page.getByRole('textbox', { name: 'Password' });
  }

  async login(username, password) {
    await this.loginButton.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}

module.exports = LoginPage;
