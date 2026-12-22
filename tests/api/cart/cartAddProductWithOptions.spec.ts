import { test } from "../../../fixtures/authenticatedApi.fixture";
import { Cameras } from "../../../constants/admin/const";
import { CartApiHelper } from "../../../utils/api/CartApiHelper";
import { CartPayloadBuilder } from "../../../utils/api/CartPayloadBuilder";
import { CartApiAssertions } from "../../../utils/api/CartApiAssertions";
import { ApiAssertions } from "../../../utils/api/ApiAssertions";

test("Should add a product with a dynamically selected mandatory option", async ({ request, apiToken }) => {

  // Build payload using database product and option information
  const { payload, expected } =
    await CartPayloadBuilder.buildProductOptionPayload(Cameras.CANON,"Blue");

  // Add product to cart
  const response = await CartApiHelper.addProduct(request,apiToken,payload);

  // Validate add response using existing common assertions
  await ApiAssertions.responseStatusIs(response, 200);

  await ApiAssertions.responseContainsExpectedMessage(
    response, "Success: You have modified your shopping cart!");

  // Retrieve cart products
  const cartResponse = await CartApiHelper.getProducts(request,apiToken);

  // Verify product and selected option
  await CartApiAssertions.assertProductOptionInCart(cartResponse,expected);
});