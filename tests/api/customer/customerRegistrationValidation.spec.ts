import { test } from "@playwright/test";
import { CustomerApiHelper } from "../../../utils/api/CustomerApiHelper";
import { ApiAssertions } from "../../../utils/api/ApiAssertions";
import { CustomerRepository } from "../../../utils/database/CustomerRepository";
import { RegistrationMessages } from "../../../constants/customer/messages";

test.describe("Customer registration validation", () => {

  // 1. Missing required fields - data-driven test
  test("Should reject registration when required fields are missing", async ({ request }) => {

    const scenarios = [
      {
        field: "firstname",
        message: RegistrationMessages.VALID_FIRST_NAME
      },
      {
        field: "lastname",
        message: RegistrationMessages.VALID_LAST_NAME
      },
      {
        field: "email",
        message: RegistrationMessages.INVALID_EMAIL
      },
      {
        field: "telephone",
        message: RegistrationMessages.VALID_TELEPHONE_RANGE
      },
      {
        field: "password",
        message: RegistrationMessages.VALID_PASSWORD_RANGE
      },
      {
        field: "confirm",
        message: RegistrationMessages.PASSWORD_MISMATCH
      },
      {
        field: "agree",
        message: RegistrationMessages.AGREE_PRIVACY_POLICY
      }

    ] as const;

    for (const scenario of scenarios) {
      const customerData = CustomerApiHelper.generateCustomerData();
      try {
        const response = await CustomerApiHelper.registerCustomer(request, customerData, { [scenario.field]: "" });

        await ApiAssertions.responseStatusIs(response, 200);

        await ApiAssertions.responseContainsExpectedMessage(response, scenario.message);

        console.log(`missing field validation passed: ${scenario.field}`);

      } finally {
        await CustomerRepository.cleanupCustomer(customerData.email);
      }
    }
  });

  //2. Password Mismatch
  test("Should fail registration when password and confirm mismatch", async ({ request }) => {

    const customerData = CustomerApiHelper.generateCustomerData();
    try {
      const response = await CustomerApiHelper.registerCustomer(request, customerData, { confirm: "Different@123" });

      await ApiAssertions.responseStatusIs(response, 200);

      await ApiAssertions.responseContainsExpectedMessage(response, RegistrationMessages.PASSWORD_MISMATCH);

    } finally {
      await CustomerRepository.cleanupCustomer(customerData.email);
    }
  });

  //3. Invalid email
  test("Should reject registration with an invalid email address", async ({ request }) => {

    const customerData = CustomerApiHelper.generateCustomerData();

    try {
      const response = await CustomerApiHelper.registerCustomer(request, customerData, { email: "invalid-email" });

      await ApiAssertions.responseStatusIs(response, 200);

      await ApiAssertions.responseContainsExpectedMessage(response, RegistrationMessages.INVALID_EMAIL);

    } finally {
      await CustomerRepository.cleanupCustomer(customerData.email);
    }
  });

});

test.describe("Password and telephone length boundaries", () => {

  const scenarios = [
    // Password boundaries
    {
      field: "password",
      value: "abc",
      expectedMessage: RegistrationMessages.VALID_PASSWORD_RANGE
    },
    {
      field: "password",
      value: "abcd",
      expectedMessage: RegistrationMessages.NEW_USER_REGISTERED
    },
    {
      field: "password",
      value: "a".repeat(40),
      expectedMessage: RegistrationMessages.NEW_USER_REGISTERED
    },
    {
      field: "password",
      value: "a".repeat(41),
      expectedMessage: RegistrationMessages.VALID_PASSWORD_RANGE
    },

    // Telephone boundaries
    {
      field: "telephone",
      value: "1",
      expectedMessage: RegistrationMessages.VALID_TELEPHONE_RANGE
    },
    {
      field: "telephone",
      value: "123",
      expectedMessage: RegistrationMessages.NEW_USER_REGISTERED
    },
    {
      field: "telephone",
      value: "1".repeat(32),
      expectedMessage: RegistrationMessages.NEW_USER_REGISTERED
    },
    {
      field: "telephone",
      value: "1".repeat(33),
      expectedMessage: RegistrationMessages.VALID_TELEPHONE_RANGE
    }
  ] as const;

  for (const scenario of scenarios) {

    test(`${scenario.field} with ${scenario.value.length} characters`, async ({ request }) => {

      const customerData = CustomerApiHelper.generateCustomerData();

      const overrides = scenario.field === "password" ? {
        password: scenario.value,
        confirm: scenario.value
      }
        : {
          telephone: scenario.value
        };

      try {

        const response = await CustomerApiHelper.registerCustomer(request, customerData, overrides);

        await ApiAssertions.responseStatusIs(response, 200);

        await ApiAssertions.responseContainsExpectedMessage(response, scenario.expectedMessage);

        console.log(`${scenario.field} boundary validation passed: ${scenario.value.length} characters`);

      } finally {
        await CustomerRepository.cleanupCustomer(customerData.email);
      }
    });

  }

});
