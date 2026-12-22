import { test, expect } from "../../../fixtures/testData/customerApi.fixture";
import { CustomerRepository } from "../../../utils/database/CustomerRepository";
import { CustomerApiHelper } from "../../../utils/api/CustomerApiHelper";
import { ApiAssertions } from "../../../utils/api/ApiAssertions";
import { RegistrationMessages } from "../../../constants/customer/messages";

test.describe("Customer Database Tests", () => {

  test("Should retrieve existing customer by email", async ({ registeredCustomer }) => {

    const customer = await CustomerRepository.getCustomerDataByEmail(registeredCustomer.email);

    expect(customer).not.toBeNull();
    expect(customer?.email).toBe(registeredCustomer.email);
  });

  test("Should retrieve nonexistent customer by email", async () => {

    const customer = await CustomerRepository.getCustomerDataByEmail(
      "api.test.nonexistent@example.com"
    );
    expect(customer).toBeNull();

  });

  test("Should reject duplicate registration", async ({ playwright, baseURL, registeredCustomer }) => {

    const anonymous = await playwright.request.newContext({ baseURL });           // creating new browser context to create new cookie session

    try {
      const response = await CustomerApiHelper.registerCustomer(anonymous, registeredCustomer);
      await ApiAssertions.responseStatusIs(response, 200);
      await ApiAssertions.responseContainsExpectedMessage(response, RegistrationMessages.DUPLICATE_USER_REJECTED);
      expect(await CustomerRepository.countByEmail(registeredCustomer.email)).toBe(1);
    } finally {
      await anonymous.dispose();
    }

  });
})