### API Testing – Cart

Implemented Postman API tests for the OpenCart cart workflow.

#### Cart API workflow

1. **POST – Add Product to Cart**
   - Verify HTTP 200 status
   - Verify success message
   - Verify product name

2. **GET – Cart Information**
   - Verify HTTP 200 status
   - Verify product exists
   - Verify expected quantity
   - Extract dynamic `cartKey`

3. **POST – Remove Product from Cart**
   - Pass dynamic `cartKey`
   - Verify HTTP 200 status
   - Verify successful removal
   - Verify cart contains zero items

4. **GET – Empty Cart**
   - Verify HTTP 200 status
   - Verify `0 item(s)`
   - Verify `Your shopping cart is empty!`

The complete workflow is executed using Postman Collection Runner with
requests chained through collection variables.

## Test Design Techniques

### Equivalence Partitioning

Input values were grouped into representative equivalence
classes, including negative numbers, zero, positive integers,
decimal values, and non-numeric values.

Representative values were selected from each partition to
reduce redundant testing while maintaining meaningful coverage.

### Boundary Value Analysis

Boundary and extreme values were tested around the quantity
input, including zero, positive values, negative values,
decimal values, and a very large quantity.