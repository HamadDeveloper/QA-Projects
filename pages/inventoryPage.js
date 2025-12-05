const { By } = require('selenium-webdriver');

class InventoryPage {
  constructor(driver) {
    this.driver = driver;
  }

  async openInventoryModule() {
    await this.driver.findElement(By.xpath("//span[text()='Inventory']")).click();
  }

  async getProductStock(productName) {
    await this.driver.findElement(By.id('search')).sendKeys(productName);
    return await this.driver.findElement(By.id('stock-count')).getText();
  }
}

module.exports = InventoryPage;
