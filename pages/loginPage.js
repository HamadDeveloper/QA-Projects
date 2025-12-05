const { By, until } = require('selenium-webdriver');

class LoginPage {
  constructor(driver) {
    this.driver = driver;
  }

  async open() {
    await this.driver.get('https://gamerpc-test.vercel.app/admin/login');

    // Wait for email field to appear
    await this.driver.wait(
      until.elementLocated(By.name('email')),
      10000
    );
  }

  async login(email, password) {
    const emailInput = await this.driver.wait(
      until.elementLocated(By.name('email')),
      10000
    );
    await emailInput.sendKeys(email);

    const passwordInput = await this.driver.wait(
      until.elementLocated(By.name('password')),
      10000
    );
    await passwordInput.sendKeys(password);

    const submitBtn = await this.driver.wait(
      until.elementLocated(By.css('button[type="submit"]')),
      10000
    );
    await submitBtn.click();
  }
}

module.exports = LoginPage;
