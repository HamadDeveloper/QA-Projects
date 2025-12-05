const { By } = require('selenium-webdriver');

class AccountsPage {
  constructor(driver) {
    this.driver = driver;
  }

  async openAccountsModule() {
    await this.driver.findElement(By.xpath("//span[text()='Accounts']")).click();
  }

  async checkInvoice(orderId) {
    await this.driver.findElement(By.id('search-invoice')).sendKeys(orderId);
    return await this.driver.findElement(By.id('invoice-status')).getText();
  }
}

module.exports = AccountsPage;
