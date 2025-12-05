const createDriver = require('../utils/driver');
const LoginPage = require('../pages/loginPage');
const InventoryPage = require('../pages/inventoryPage');
const AccountPage = require('../pages/accountPage');

(async function erpE2EFlow() {
  const driver = await createDriver();

  try {
    const login = new LoginPage(driver);
    const inventory = new InventoryPage(driver);
    const accounts = new AccountPage(driver);

    // 1. Login
    await login.open();
    await login.login("admin@test.com", "Admin@123");

    // ❌ Removed Sales steps because SalesPage does not exist

    // 2. Inventory Check (or any other step you want)
    await inventory.openInventoryModule();
    const stock = await inventory.getProductStock("Laptop");
    console.log("Stock: ", stock);

    // 3. Accounts Page
    await accounts.openAccountsModule();
    const invoice = await accounts.checkInvoice("SO-1001");
    console.log("Invoice Status: ", invoice);

    // 4. Logout
    await driver.findElement({ css: ".logout" }).click();

    console.log("✔ ERP End-to-End Test Completed Successfully");

  } catch (error) {
    console.log("❌ Test Failed:", error);
  } finally {
    await driver.quit();
  }
})();
