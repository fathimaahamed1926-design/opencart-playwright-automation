# OpenCart API Testing

## API-001: Add Product to Cart

**Endpoint:** `checkout/cart/add`

**Method:** POST

**Request URL:**
`http://localhost/opencart/upload/index.php?route=checkout/cart/add`

### Request Body

Content-Type: `application/x-www-form-urlencoded`

| Parameter | Value |
|---|---|
| product_id | 43 |
| quantity | 1 |

### Expected Result

- Status code should be `200 OK`
- Response should be JSON
- Response should contain a success message
- Response should contain the cart total

### Actual Result

- Status code: `200 OK`
- Response: JSON
- Success message received
- Cart total received

**Result:** PASS

## API-002: Get Cart Information

**Endpoint:** common/cart/info

**Method:** GET

**Request URL:**

http://localhost/opencart/upload/index.php?route=common/cart/info

### Request Body

No request body required.

### Expected Result
Status code should be 200 OK
Response should contain the cart information
Response should contain the product name
Response should contain the expected product quantity
Response should contain a dynamic cart key for the product
Cart key should be extracted for use in the Remove Product request

### Actual Result
Status code: 200 OK
Cart information received
Product name MacBook received
Product quantity 2 received
Dynamic cart key successfully extracted
Cart key stored as {{cartKey}}

**Result:** PASS

## API-003: Remove Product from Cart

**Endpoint:** checkout/cart/remove

**Method:** POST

**Request URL:**

http://localhost/opencart/upload/index.php?route=checkout/cart/remove

### Request Body

Content-Type: application/x-www-form-urlencoded

Parameter	Value
key	{{cartKey}}

{{cartKey}} is dynamically extracted from the Get Cart Information request.

### Expected Result
Status code should be 200 OK
Response should be JSON
Response should contain a successful cart modification message
Response should indicate that the cart contains 0 item(s)

### Actual Result
Status code: 200 OK
Response: JSON
Successful cart modification message received
Cart total indicates 0 item(s)

**Result:** PASS

## API-004: Verify Empty Cart

**Endpoint:** common/cart/info

**Method:** GET

**Request URL:**

http://localhost/opencart/upload/index.php?route=common/cart/info

### Request Body

No request body required.

### Expected Result
Status code should be 200 OK
Response should contain the empty cart message
Response should contain 0 item(s)
Response should indicate that the shopping cart is empty

### Actual Result
Status code: 200 OK
Empty cart message received
Response contains 0 item(s)
Response contains Your shopping cart is empty!

**Result:** PASS

## API-005 — Invalid Product ID

| Field               | Details                                 |
| ------------------- | --------------------------------------- |
| **Test ID**         | API-005                                 |
| **Test Name**       | Add product with invalid Product ID     |
| **Method**          | POST                                    |
| **Endpoint**        | `/index.php?route=checkout/cart/add`    |
| **Test Data**       | `product_id=999999`, `quantity=1`       |
| **Expected Result** | Product should not be added to the cart |
| **Actual Result**   | HTTP 200; response is `[]`              |
| **Status**          | ✅ Pass                                  |
| **Assessment**      | No product added                        |


## API-006: Zero Quantity Handling

| Field               | Details                                                    |
| ------------------- | ---------------------------------------------------------- |
| **Test ID**         | API-006                                                    |
| **Test Name**       | Add product with zero quantity                             |
| **Method**          | POST                                                       |
| **Endpoint**        | `/index.php?route=checkout/cart/add`                       |
| **Test Data**       | `product_id=43`, `quantity=0`                              |
| **Expected Result** | Product should not be added                                |
| **Actual Result**   | HTTP 200; cart remains at `0 item(s)`                      |
| **Status**          | ✅ Pass*                                                    |
| **Assessment**      | API returns a success message despite cart remaining empty |

## API-007 — Negative Quantity

| Field               | Details                                                 |
| ------------------- | ------------------------------------------------------- |
| **Test ID**         | API-007                                                 |
| **Test Name**       | Add product with negative quantity                      |
| **Method**          | POST                                                    |
| **Endpoint**        | `/index.php?route=checkout/cart/add`                    |
| **Test Data**       | `product_id=43`, `quantity=-1`                          |
| **Expected Result** | Product should not be added                             |
| **Actual Result**   | HTTP 200; cart contains `0 item(s)`                     |
| **Status**          | ✅ Pass*                                                 |
| **Assessment**      | API returns a success message although no item is added |

## API-008 — Missing Quantity

| Field               | Details                                                              |
| ------------------- | -------------------------------------------------------------------- |
| **Test ID**         | API-008                                                              |
| **Test Name**       | Add product without Quantity                                         |
| **Method**          | POST                                                                 |
| **Endpoint**        | `/index.php?route=checkout/cart/add`                                 |
| **Test Data**       | `product_id=43`; `quantity` omitted                                  |
| **Expected Result** | API should handle missing quantity according to its defined behavior |
| **Actual Result**   | HTTP 200; product added with `1 item(s)`                             |
| **Status**          | ✅ Pass                                                               |
| **Assessment**      | API applies a default quantity of 1                                  |

## API-009 — Missing Product ID

| Field               | Details                              |
| ------------------- | ------------------------------------ |
| **Test ID**         | API-009                              |
| **Test Name**       | Add product without Product ID       |
| **Method**          | POST                                 |
| **Endpoint**        | `/index.php?route=checkout/cart/add` |
| **Test Data**       | `quantity=1`; `product_id` omitted   |
| **Expected Result** | Product should not be added          |
| **Actual Result**   | HTTP 200; response is `[]`           |
| **Status**          | ✅ Pass                              |
| **Assessment**      | No product added                     |

## API-010 — Invalid Product ID Data Type

| Field               | Details                                                      |
| ------------------- | ------------------------------------------------------------ |
| **Test ID**         | API-010                                                      |
| **Test Name**       | Add product with invalid Product ID data type                |
| **Method**          | POST                                                         |
| **Endpoint**        | `/index.php?route=checkout/cart/add`                         |
| **Test Data**       | `product_id=abc`, `quantity=1`                               |
| **Expected Result** | Product should not be added                                  |
| **Actual Result**   | HTTP 200; response is `[]`                                   |
| **Status**          | ✅ Pass                                                       |
| **Assessment**      | Invalid product ID type is rejected without adding a product |

## API-011 — Invalid Quantity Data Type

| Field               | Details                                                    |
| ------------------- | ---------------------------------------------------------- |
| **Test ID**         | API-011                                                    |
| **Test Name**       | Add product with invalid Quantity data type                |
| **Method**          | POST                                                       |
| **Endpoint**        | `/index.php?route=checkout/cart/add`                       |
| **Test Data**       | `product_id=43`, `quantity=abc`                            |
| **Expected Result** | Product should not be added                                |
| **Actual Result**   | HTTP 200; cart contains `0 item(s)`                        |
| **Status**          | ✅ Pass*                                                    |
| **Assessment**      | API returns a success message although no product is added |

## API-012 - Large quantity

| Field          | Details                                                                    |
| -------------- | -------------------------------------------------------------------------- |
| **Test ID**    | API-012                                                                    |
| **Test Name**  | Add product with large quantity                                          |
| **Input**      | `product_id=43`, `quantity=999999`                                            |
| **Expected**   | Large quantity should be rejected or handled according to business rules |
| **Actual**     | HTTP 200; unusual large quantity is accepted                                              |
| **Status**     | ⚠️ Observation                                                             |
| **Assessment** | API returns a success message eventhough large quantity is added                           |

## API-013 - Decimal Quantity

| Field          | Details                                                                    |
| -------------- | -------------------------------------------------------------------------- |
| **Test ID**    | API-013                                                                    |
| **Test Name**  | Add product with decimal quantity                                          |
| **Input**      | `product_id=43`, `quantity=2.5`                                            |
| **Expected**   | Decimal quantity should be rejected or handled according to business rules |
| **Actual**     | HTTP 200; quantity becomes `2`                                             |
| **Status**     | ⚠️ Observation                                                             |
| **Assessment** | API converts decimal quantity to a whole number                            |



