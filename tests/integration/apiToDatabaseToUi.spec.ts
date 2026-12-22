import { test, expect } from "../../fixtures/testData/customerApi.fixture";
import { CustomerRepository } from "../../utils/database/CustomerRepository";
import { LoginPage } from "../../pages/customer/login/LoginPage";
import { MyAccountPage } from "../../pages/customer/myAccount/MyAccountPage";
import { EditAccountPage } from "../../pages/customer/myAccount/EditAccountPage";

test("API-created customer can log in through UI and verify account details", async ({ page, registeredCustomer }) => {

  //1. Check registered values against database records
  const customer = await CustomerRepository.getCustomerDataByEmail(registeredCustomer.email);

  expect(customer).not.toBeNull();

  const { password, ...expectedDetails } = registeredCustomer;

  expect(customer).toMatchObject(expectedDetails);
  expect(customer?.customerId).toBeGreaterThan(0);

  //2. Login to UI via API created customer credentials
  const loginPage = new LoginPage(page);
  await loginPage.openLoginPage();
  await loginPage.login(registeredCustomer.email, registeredCustomer.password);

  //3. Verify Successfull Login
  const myAccountPage = new MyAccountPage(page);
  await myAccountPage.verifyPageLoaded();

  //4. Open Account Details
  await myAccountPage.openEditAccountInformation();

  //5. Validate UI data against API created data
  const editAccountPage = new EditAccountPage(page);
  const accountDetails = await editAccountPage.getAccountDetails();

  expect(accountDetails).toEqual({
    firstName: registeredCustomer.firstName,
    lastName: registeredCustomer.lastName,
    email: registeredCustomer.email,
    telephone: registeredCustomer.telephone
  });

})