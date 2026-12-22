
import { test, expect } from "../../fixtures/testData/customerApi.fixture";
import { CustomerRepository } from "../../utils/database/CustomerRepository";

test.describe("Negative Api to Database UI scenarios", ()=> {

test("API-created customer cannot log in with incorrect password", async ({ loginPage, registeredCustomer }) => {

  // 1. Verify customer exists in database
  const customerBeforeLogin = await CustomerRepository.getCustomerDataByEmail(registeredCustomer.email);

  expect(customerBeforeLogin).not.toBeNull();

  // 2. Attempt login with incorrect password
  await loginPage.openLoginPage();

  await loginPage.login(registeredCustomer.email, "IncorrectPassword123!");

  // 3. Verify login failure and customer is not authenticated
  await loginPage.failedToLogin();

  // 5. Verify customer still exists in database
  const customerAfterLogin = await CustomerRepository.getCustomerDataByEmail(registeredCustomer.email);

  expect(customerAfterLogin).not.toBeNull();

  expect(customerAfterLogin).toEqual(customerBeforeLogin);

});

test("Guest cannot access customer account page", async ({ loginPage, myAccountPage, }) => {

    // 1. Navigate directly to protected account page
    await myAccountPage.openMyAccountPage();

    // 2. Verify redirect to login page
    await myAccountPage.redirectedToLoginPage();

    // 3. Verify login form is displayed
    await loginPage.verifyLoginCredentialsVisible();

});

test("Customer cannot access account page after logout",async ({ loginPage, myAccountPage, logoutPage, homePage, registeredCustomer }) => {

    // 1. Login using API-created customer credentials
    //Open login page
    await loginPage.openLoginPage();

    // Login using registeredCustomer credentials
    await loginPage.login(registeredCustomer.email, registeredCustomer.password);

    // 2. Verify My Account page is loaded
    await myAccountPage.verifyPageLoaded();

    // 3. Logout
    await logoutPage.logoutViaAccountMenu();

    // 4. Verify homepage loaded
    await homePage.verifyHomePageLoaded();

    // 5. Attempt to access protected account page
    await myAccountPage.openMyAccountPage();
    
    // 6. Verify session is invalidated
    await myAccountPage.redirectedToLoginPage();

  }
);

})
