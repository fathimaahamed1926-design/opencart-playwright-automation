import { Macbooks } from "../../../constants/admin/const";
import {test, expect} from "../../../fixtures/authenticatedApi.fixture";
import { CartApiHelper } from "../../../utils/api/CartApiHelper";
import { ProductDatabaseHelper } from "../../../utils/database/ProductDatabaseHelper";
import { ApiAssertions } from "../../../utils/api/ApiAssertions";

test("user can edit a product in the cart", async({request,apiToken})=>{
  //Retrieve product Id
  const productId= await ProductDatabaseHelper.getProductId(Macbooks.MACBOOK_AIR);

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

  //Update product quantity to 3
  const editPayload = {
    key: String(cartProduct.cart_id),
    quantity: "3"
  }

  const editResponse = await CartApiHelper.editProduct(request, apiToken, editPayload);

  await ApiAssertions.responseStatusIs(editResponse, 200);

  await ApiAssertions.responseContainsExpectedMessage(
    editResponse,
    "Success: You have modified your shopping cart!"
  );

  //Retrive cart again to check if the quantity is updated correctly
  const updatedCartProduct = await CartApiHelper.findProduct(request, apiToken, productId);

  if (!updatedCartProduct) {
  throw new Error(`Product ID ${productId} was not found in the cart.`);
}
  expect(Number(updatedCartProduct.quantity)).toBe(3);

})