# OpenCart Test Automation Framework

A scalable end-to-end test automation framework for a locally hosted OpenCart e-commerce application, developed using **Playwright and TypeScript**.

The framework automates Customer, Admin, and Guest application workflows using a maintainable Page Object Model architecture, reusable components, custom Playwright fixtures, environment-based configuration, and reusable authenticated state.

The project also integrates directly with **MySQL** to support test-data cleanup and cross-layer validation, allowing UI operations to be independently verified against the application's persisted database state.

The framework covers the OpenCart Admin Portal, Customer Portal, and Guest Checkout workflows and is being continuously enhanced as part of my automation engineering portfolio.

The project demonstrates not only UI automation but also automation framework design, reusable business workflows, database validation, automatic test-data cleanup, and defect reporting practices commonly used in enterprise QA teams.

---

## Key Features

- End-to-end web automation using Playwright and TypeScript
- Separate Customer, Admin, and Guest test projects
- Page Object Model (POM) architecture
- Reusable page components and fixtures
- Reusable authentication state using Playwright `storageState`
- Environment-based configuration
- Dynamic and isolated test-data generation using Faker
- Fixture-based test setup and automatic teardown
- Product CRUD automation
- Customer checkout automation
- Guest checkout automation
- Product filtering and pagination handling
- MySQL database integration
- Playwright API request testing and Postman API collection
- UI-to-database persistence validation
- Database-level test-data cleanup
- Reusable database and authentication utilities
- Playwright HTML reporting
- Complete end-to-end customer purchase workflow
- Search products and validate product details
- Shopping cart quantity management
- Checkout automation using reusable page components
- Business-rule validation (availability before purchase)
- Business Flow abstraction for reusable end-to-end workflows
- Repository pattern for database operations
- CI-ready GitHub Actions workflow

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- MySQL
- XAMPP
- OpenCart
- Faker
- Playwright HTML Reporter
- Git 
- GitHub Actions

---

## Framework Highlights

✔ Layered framework architecture

✔ Page Object Model (POM)

✔ Component Object Model

✔ Business Flow abstraction

✔ Custom Playwright fixtures

✔ Environment-based configuration

✔ Persistent authentication

✔ Dynamic test-data generation

✔ MySQL database validation

✔ Automatic database cleanup

✔ Repository pattern

✔ End-to-end business workflows

✔ Defect reporting

---

## Key Automation Concepts Demonstrated

### Page Object Model

The framework uses the Page Object Model to separate test logic from UI implementation details.

Page objects are organised by application area:

- Admin
- Customer
- Shared/base functionality

Reusable UI elements are further separated into component classes.

This keeps test cases focused on business behaviour rather than locator implementation.

---

### Reusable Components

Common UI elements are represented using reusable component classes.

Examples include:

- Header components
- Footer components
- Account menu components
- Product components
- Admin toolbar components
- Alert/message components
- ProductDetailsComponent
- Account registeration component

This reduces locator duplication and improves maintainability.

---

### Custom Playwright Fixtures

Custom Playwright fixtures are used to inject page objects and reusable test dependencies directly into tests.

The framework also includes a disposable product fixture for tests that require temporary product data.

Example:

```ts
test(
  "Admin can update existing product details",
  async ({ productsPage, addOrEditProductsPage, disposableProduct }) => {

    const newModelName = "product 200";

    await productsPage.editProduct(disposableProduct.productName);

    await addOrEditProductsPage.setModel(newModelName);
    await addOrEditProductsPage.saveDetails();

    await productsPage.editProduct(disposableProduct.productName);

    const updatedModelName =
      await addOrEditProductsPage.getModel();

    expect(updatedModelName).toBe(newModelName);
  }
);
```
The fixture creates isolated test data and performs cleanup after the test completes.

For customer address workflows, the fixture also provides registerAddressForCleanup() to track addresses created or updated during a test. Registered addresses are cleaned up during fixture teardown, helping prevent test data from remaining in the database when a test fails before UI deletion.

Example:

registerAddressForCleanup(billingInfo);

// After editing the address
registerAddressForCleanup(updatedAddress);

This keeps address tests isolated while allowing the test itself to validate the complete add, edit and delete workflow through the UI.

The cleanup mechanism acts as a safety net rather than replacing UI deletion.

The test continues to validate the complete CRUD workflow through the UI:

ADD → VERIFY → EDIT → VERIFY → DELETE → VERIFY

The database cleanup only removes test data that remains after the test.

## Successful test:

UI creates address
      ↓
UI edits address
      ↓
UI deletes address
      ↓
Test passes
      ↓
Fixture cleanup
      ↓
Address no longer exists
      ↓
No database deletion required


## Failed test:

If a test fails before the UI deletion is completed:

UI creates address
      ↓
UI edits address
      ↓
Test fails
      ↓
Fixture teardown executes
      ↓
Database checks for registered address
      ↓
Address still exists
      ↓
DELETE FROM oc_address

This prevents failed tests from leaving unwanted records in the database.

---

## Database Integration Testing

The framework connects directly to the OpenCart MySQL database for backend validation and test-data management.

Database helper classes provide reusable methods for executing parameterised SQL queries.

This allows the automation suite to validate not only what appears in the browser, but also whether UI operations are correctly persisted in the database.

### UI-to-Database Validation

The current suite validates scenarios including:

- Admin-created products are persisted correctly in the database
- Product updates made through the UI are reflected in the database
- Products deleted through the UI are removed from the database
- Invalid admin login attempts are recorded correctly

Example:

```ts
const dbProductDetails =
  await ProductDatabaseHelper.getProductDetails(
    disposableProduct.productName
  );

expect(dbProductDetails).not.toBeNull();

if (!dbProductDetails) {
  throw new Error(
    `Product '${disposableProduct.productName}' was not found in database`
  );
}

expect(dbProductDetails.productName)
  .toBe(disposableProduct.productName);

expect(dbProductDetails.model)
  .toBe(disposableProduct.model);
```

---

## Test Data Isolation and Cleanup

Tests that create temporary product data use fixture-based lifecycle management.

A disposable product is created before the test requires it and removed afterwards using database helper methods.

Product cleanup accounts for OpenCart's relational database structure by removing dependent product records before removing the main product record.

This helps prevent:

- Test-data accumulation
- Dependencies between test runs
- Modification of permanent OpenCart sample products
- False failures caused by stale test data

---

## Authentication Management

The framework supports separate authentication flows for:

- Admin users
- Customer users

Playwright authentication state is stored and reused where appropriate to avoid unnecessary login operations.

Authentication state files and environment-specific credentials are excluded from source control.

---

## Dynamic Test Data

Randomised test data is generated for scenarios that create new application records.

Examples include dynamically generated:

- Product names
- Product models

This reduces conflicts between repeated test executions and supports isolated CRUD testing.

---

## Current Automated Test Coverage

### Admin Authentication

The current suite covers:

- Successful admin login
- Invalid password
- Invalid username
- Invalid username and password
- Recording invalid login attempts in the database
- Multiple failed login attempts
- Account/login blocking behaviour after repeated invalid attempts

### Admin Product Management

Automated product scenarios currently include:

- Filter products by name
- Filter products by status
- Create a new product
- Read existing product details
- Update product details
- Delete a product

### Admin UI-Database Integration

The framework integrates directly with MySQL to support:

- UI-to-database persistence validation
- Product verification
- Automatic cleanup of generated product data
- Automatic cleanup of generated customer data
- Repository-based database operations

### Order Verification E2E

Implemented an end-to-end order verification flow across the Customer and Admin portals:

Customer Portal
→ Place Order
→ Database: Retrieve newly created Order ID
→ Admin Portal
→ Search Order
→ Verify Order Status
→ Verify Customer
→ Verify Product
→ Verify Quantity

Key implementation:
- Customer and Admin sessions use separate browser contexts.
- Customer authentication uses Playwright `storageState`.
- Admin authentication uses `loginAsAdmin()` because the Admin portal uses dynamic session tokens.
- Database helper retrieves the newly created `order_id`.
- POMs are used for Orders and Order Details pages.
- The test validates data across both UI portals using the same order.

### Customer Portal

Customer authentication infrastructure and customer-side Page Objects are included in the framework.

Additional customer workflows are being progressively added.

### Guest

- Guest checkout
- Guest registration during checkout
- Automatic customer cleanup

### End-to-End Business Workflows

The framework automates complete customer purchasing scenarios, including:

- Product search
- Product selection
- Availability validation
- Add to cart
- Cart updates
- Checkout
- Order confirmation

The scenarios focus on business behaviour rather than isolated UI interactions.

---

## API Testing

API testing is developed alongside the Playwright UI automation framework. The remote repository contains Postman API assets and Playwright API tests for authentication, customer registration and database integration, and Cart API workflows.

### API Testing with Postman

The repository includes a Postman collection and supporting test-case documentation:

- `api-testing/postman/OpenCart-API-Testing.json`
- `api-testing/postman/test-cases.md`
- `api-testing/postman/README.md`

The collection covers OpenCart API request workflows and includes a recorded collection-run result of 13/13 tests passed.

### Playwright API and Database Integration

The current remote Playwright API tests include:

- Verify a customer registered through the API is persisted in the MySQL database.
- Retrieve an existing customer by email.
- Verify that a customer lookup returns no result for a non-existent email.
- Verify duplicate customer registration is rejected and does not create a duplicate database record.

The implementation uses reusable customer API helpers, API assertions, test fixtures and the existing database repository layer.

### Cart API Automation

The following Cart API scenarios are implemented in the repository:

- Add a product with a required option, discovering the option and option-value IDs dynamically from the database rather than hardcoding them in the test.
- Edit a cart item's quantity.
- Remove a cart item and verify that it is no longer returned by the cart endpoint.

The implementation uses a dedicated API authentication fixture, reusable Cart API helper methods, typed cart response structures, database-backed product/option discovery, payload-building logic, and reusable API response assertions.

Relevant files include:

- `tests/api/cart/cartAddProductWithOptions.spec.ts`
- `tests/api/cart/cartEditProduct.spec.ts`
- `tests/api/cart/cartRemoveProduct.spec.ts`
- `utils/api/CartApiHelper.ts`
- `utils/api/CartPayloadBuilder.ts`
- `utils/api/CartApiAssertions.ts`
- `fixtures/authenticatedApi.fixture.ts`
- `utils/authentication/OpenCartApiAuth.ts`

### API Testing Approach

The API tests use Playwright's `APIRequestContext` to send requests and inspect responses. API operations are verified through response assertions and, where applicable, follow-up API calls and MySQL database checks.

OpenCart API authentication is session-based: the API login response provides an API token, which is supplied to subsequent API requests. Credentials are read from environment configuration and must not be committed to source control.

### Planned API Enhancements

The following topics remain planned and are not represented as completed functionality:

- JSON schema validation for API response structures.
- API contract testing and backward-compatibility checks.
- Additional request validation and negative/boundary scenarios.
- Further API workflows such as order operations, if required by the project scope.

### Negative Customer Registration Testing

Negative test scenarios were created to verify that the customer registration endpoint correctly validates invalid, incomplete, and duplicate registration data.

The tests use Postman, dynamic test data, environment variables, and response assertions to validate both HTTP responses and application-level validation messages.

| Test Scenario      | Test Data / Condition           | Expected Result                                             |
| ------------------ | ------------------------------- | ----------------------------------------------------------- |
| Missing First Name | `firstname` omitted             | Registration rejected with First Name validation message    |
| Missing Last Name  | `lastname` omitted              | Registration rejected with Last Name validation message     |
| Missing Email      | `email` omitted                 | Registration rejected with Email validation message         |
| Missing Password   | `password` omitted              | Registration rejected with Password validation message      |
| Password Mismatch  | password mismatch               | Registration rejected with password confirmation validation |
| Invalid Email      | Invalid email format supplied   | Registration rejected with invalid email validation message |
| Duplicate Email    | Email id already registered     | Registration rejected with duplicate email warning          |
| Reject Terms       | uncheck Privacy Policy          | Registration rejected with agreement warning                |


The negative tests verify application behaviour rather than relying solely on HTTP status codes.

For example, the registration endpoint can return:

**HTTP 200 OK**

while still rejecting the registration because the application returns the registration page containing a validation error.

Therefore, response-body assertions are used to verify the actual business outcome.

#### Example:

pm.test("Privacy policy agreement error is displayed", function () {
    pm.expect(pm.response.text()).to.include(
        "Warning: You must agree to the Privacy Policy!"
    );
});

pm.test("Registration is rejected and ccount is not created", function () {
    pm.expect(pm.response.text()).to.not.include(
        "Your Account Has Been Created!"
    );
});

#### Key Findings
- Required-field validation was tested for First Name, Last Name, Email, and Password.
- Password confirmation validation was tested using mismatched passwords.
- Email format validation was tested using an invalid email address.
- Duplicate-account handling was verified using an already registered email address.
- Privacy Policy/account agreement validation was tested by omitting the agree parameter from the request.

The tests demonstrate that HTTP 200 does not necessarily mean that the registration was successful; the application-level response must also be validated.

#### Test Coverage

Customer Registration – Negative Testing

✓ Missing First Name
✓ Missing Last Name
✓ Missing Email
✓ Missing Password
✓ Password Mismatch
✓ Invalid Email
✓ Duplicate Email
✓ Reject Terms / Privacy Policy

---

## Project Structure

The repository is organised by application layer and test area. Key folders include:

```text
.
├── api-testing/
│   ├── docs/
│   └── postman/
├── components/
│   ├── admin/
│   ├── customer/
│   └── common/
├── constants/
├── docs/
├── enums/
├── fixtures/
│   ├── testData/
│   ├── authenticatedApi.fixture.ts
│   ├── admin.fixture.ts
│   ├── customer.fixture.ts
│   └── guest.fixture.ts
├── flows/
├── pages/
│   ├── admin/
│   └── customer/
├── scripts/
├── testdata/
│   ├── admin/
│   └── customer/
├── tests/
│   ├── admin/
│   ├── api/
│   │   ├── authentication/
│   │   ├── cart/
│   │   └── customer/
│   ├── customer/
│   ├── guest/
│   └── setup/
├── types/
├── utils/
│   ├── api/
│   ├── authentication/
│   └── database/
├── playwright.config.ts
├── package.json
└── README.md
```

---

## Environment Configuration

Environment-specific configuration is managed using `.env` files.

Sensitive configuration such as credentials and authentication state is excluded from Git using `.gitignore`.

Example configuration:

```env
BASE_URL=<local-opencart-url>
ADMIN_USERNAME=<admin-username>
ADMIN_PASSWORD=<admin-password>
CUSTOMER_EMAIL=<customer-email>
CUSTOMER_PASSWORD=<customer-password>
```

Do not commit real credentials or authentication state files to source control.

---

## Running the Project

### Install dependencies

```bash
npm install
```

### Start the local application

The current framework runs against a locally hosted OpenCart instance using XAMPP with Apache and MySQL.

Ensure the OpenCart application and database are running before executing the tests.

### Run the complete test suite

```bash
npx playwright test --workers=1
```

### Run Admin tests

```bash
npx playwright test --project=admin --workers=1
```

### Run tests in headed mode

```bash
npx playwright test --headed --workers=1
```

### Open the HTML report

```bash
npx playwright show-report
```

---

## Test Reporting and Debugging

Playwright's built-in tooling is used for test execution analysis and debugging.

The framework supports:

- HTML reports
- Screenshots
- Video recording
- Playwright traces
- Error context

Trace Viewer is particularly useful for analysing failed tests by reviewing browser state, locator actions, network activity and execution timing.

---

## Known Application Issues

During automation development, application defects are documented using structured bug reports.

Current documented issues include:

|    ID   |                              Description                                    |Status|
|---------|---------------------------------------------------------------------------------|------|
| BUG-001 | Guest Checkout displays no payment methods                                      | Open |
| BUG-002 | Checkout Continue button occasionally requires a second click due to AJAX issue | open |

---

## Current Execution Strategy

The full local suite is currently executed using a single Playwright worker.

```bash
npx playwright test --workers=1
```

The local OpenCart environment uses shared application and authentication state, and some admin scenarios intentionally manipulate session/login state.

Sequential execution currently provides deterministic test isolation while the framework's parallel execution strategy is being further developed.

---

## Planned Enhancements

The framework is actively being expanded.

Planned work includes:

- Additional customer portal test coverage
- Shopping cart workflows
- Checkout workflows
- Product search and browsing scenarios
- Additional negative and boundary tests
- Expanded database validation
- Expanded API test coverage
- JSON schema validation and API contract testing
- Automated execution through GitHub Actions
- Additional reporting capabilities
- Cypress automation framework
- Wishlist automation
- Password reset workflows
- Cross-browser CI execution
- Improved parallel test isolation
- CI/CD integration
- Docker-based execution

---

## What This Project Demonstrates

This project is intended to demonstrate practical automation engineering skills rather than only individual UI test scripts.

It includes experience with:

- End-to-end browser automation
- TypeScript
- Playwright
- Page Object Model architecture
- Object-oriented test framework design
- Custom fixtures
- Reusable UI components
- Asynchronous programming
- Dynamic test-data generation
- Authentication state management
- Relational database validation
- SQL
- UI-to-database integration testing
- Test-data lifecycle management
- Test isolation
- Failure investigation using Playwright Trace Viewer
- Git-based source control

---

## Project Status

**Active Development**

The framework currently contains working Admin authentication, Admin product-management and UI-to-database integration scenarios, with additional Admin and Customer functionality being progressively automated.

The test suite currently passes successfully in its documented sequential local execution configuration.

---

## Author

**Fathima Ahamed**

QA / Test Automation Engineer

Technologies: Playwright | TypeScript | JavaScript | SQL | End-to-End Testing