import { Macbooks } from "../../../constants/admin/const";
import {test, expect} from "../../../fixtures/authenticatedApi.fixture";
import { CartApiHelper } from "../../../utils/api/CartApiHelper";
import { ProductDatabaseHelper } from "../../../utils/database/ProductDatabaseHelper";
import { ApiAssertions } from "../../../utils/api/ApiAssertions";

test("user can remove a product in the cart", async({request,apiToken})=>{
  //Retrieve product Id
  const productId= await ProductDatabaseHelper.getProductId(Macbooks.MACBOOK_PRO);

  //Add product to the cart
  const addPayload = {
    product_id: String(productId),
    quantity:"1"
  };

  const addResponse = await CartApiHelper.addProduct(
    request,
    apiToken,
    addPayload
  );

  await ApiAssertions.responseStatusIs(addResponse, 200);

  await ApiAssertions.responseContainsExpectedMessage(
    addResponse,
    "Success: You have modified your shopping cart!"
  );

  //Retrieve cart products and find the test product 
  const cartProduct = await CartApiHelper.findProduct(request, apiToken, productId);

  if (!cartProduct) {
  throw new Error(`Product ID ${productId} was not found in the cart.`);
}
  expect(Number(cartProduct.quantity)).toBe(1);

  //remove the product
  const removePayload = {
    key: String(cartProduct.cart_id)
  }

  const removeResponse = await CartApiHelper.removeProduct(request, apiToken, removePayload);

  await ApiAssertions.responseStatusIs(removeResponse, 200);
  await ApiAssertions.responseContainsExpectedMessage(
    removeResponse,
    "Success: You have modified your shopping cart!"
  );

  //Retrive cart again to check if the product is removed
  const updatedCartProduct = await CartApiHelper.findProduct(request, apiToken, productId);

  expect(updatedCartProduct).toBe(null);

})