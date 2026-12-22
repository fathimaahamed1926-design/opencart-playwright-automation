
import { ProductDatabaseHelper } from "../database/ProductDatabaseHelper";
import { CartAddProductPayload } from "./CartApiHelper";

export interface ExpectedCartOption {
  productId: number;
  quantity: number;
  productOptionId: number;
  optionName: string;
  optionValue: string;
  productOptionValueId: number;
}

export interface BuiltCartPayload {
  payload: CartAddProductPayload;
  expected: ExpectedCartOption;
}

export class CartPayloadBuilder {

  static async buildProductOptionPayload(
    productName: string,
    desiredOptionValue: string,
    quantity: number = 1
  ): Promise<BuiltCartPayload> {

    // Retrieve product ID
    const productId = await ProductDatabaseHelper.getProductId(productName);

    if (!productId) {
      throw new Error(`Product not found: ${productName}`);
    }

    // Retrieve product options
    const options = await ProductDatabaseHelper.getProductOptions(productName);

    const requiredOption = options.find(option => option.required);

    if (!requiredOption) {
      throw new Error(`No required option found for ${productName}`);
    }

    // Find requested option value and check availability
    const availableValue = requiredOption.values.find(value =>
      value.name === desiredOptionValue &&
      (value.subtract === 0 || value.quantity > 0)
    );

    if (!availableValue) {
      throw new Error(
        `Option value "${desiredOptionValue}" is unavailable for ${productName}`
      );
    }

    // Construct API payload
    const payload: CartAddProductPayload = {
      product_id: String(productId),
      quantity: String(quantity)
    };

    payload[`option[${requiredOption.productOptionId}]`] =
      String(availableValue.productOptionValueId);

    return {
      payload,
      expected: {
        productId,
        quantity,
        productOptionId: requiredOption.productOptionId,
        optionName: requiredOption.name,
        optionValue: availableValue.name,
        productOptionValueId: availableValue.productOptionValueId
      }
    };
  }
}
