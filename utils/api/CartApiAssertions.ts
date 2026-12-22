
import { APIResponse, expect } from "@playwright/test";
import { ExpectedCartOption } from "./CartPayloadBuilder";

interface CartProductOption {
  product_option_id: number | string;
  product_option_value_id: number | string;
  name: string;
  value: string;
}

interface CartProduct {
  product_id: number | string;
  quantity: number | string;
  option: CartProductOption[];
}

interface CartProductsResponse {
  products: CartProduct[];
}

export class CartApiAssertions {

  static async assertProductOptionInCart(
    response: APIResponse,
    expected: ExpectedCartOption
  ): Promise<void> {

    expect(response.status()).toBe(200);

    const body = await response.json() as CartProductsResponse;

    expect(body.products).toBeDefined();

    const addedProduct = body.products.find(
      product => Number(product.product_id) === expected.productId
    );

    expect(addedProduct).toBeDefined();

    expect(Number(addedProduct!.quantity)).toBe(expected.quantity);

    const selectedOption = addedProduct!.option.find(
      option =>
        Number(option.product_option_id) === expected.productOptionId
    );

    expect(selectedOption).toBeDefined();

    expect(selectedOption!.name).toBe(expected.optionName);
    expect(selectedOption!.value).toBe(expected.optionValue);

    expect(Number(selectedOption!.product_option_value_id))
      .toBe(expected.productOptionValueId);
  }
}
