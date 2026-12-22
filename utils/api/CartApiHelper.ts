import { APIRequestContext, APIResponse } from "@playwright/test";

export type CartAddProductPayload = {
  product_id: string;
  quantity: string;
  [key: string]: string;
}

export type CartEditProductPayload = {
  key: string;
  quantity: string;
}

export type CartRemoveProductPayload = {
  key:string;
}

export type CartProduct = {
  cart_id: number | string;
  product_id: number | string;
  quantity: number | string;
}

export type CartProductResponse = {
  products: CartProduct[];
}

export class CartApiHelper {
  static async addProduct(
    request: APIRequestContext,
    apiToken: string,
    payload: CartAddProductPayload
  ): Promise<APIResponse> {
    return await request.post(`index.php?route=api/cart/add&api_token=${encodeURIComponent(apiToken)}`, {
      form: payload
    })
  }

  static async getProducts(
    request: APIRequestContext,
    apiToken: string
  ): Promise<APIResponse> {

    return await request.get(
      `index.php?route=api/cart/products&api_token=${encodeURIComponent(apiToken)}`
    );
  }

  static async editProduct(
    request: APIRequestContext,
    apiToken: string,
    payload: CartEditProductPayload
  ): Promise<APIResponse> {

    return await request.post(
      `index.php?route=api/cart/edit&api_token=${encodeURIComponent(apiToken)}`, {
        form:payload
      }
    )
  }

  static async findProduct(
    request: APIRequestContext,
    apiToken: string,
    productId: number
  ): Promise<CartProduct | null> {

    const cartResponse = await this.getProducts(request, apiToken);
    const cartBody = await cartResponse.json() as CartProductResponse;

    const cartProduct = cartBody.products.find(
      product=>Number(product.product_id) === productId
    );

    if (!cartProduct) {
    return null;
  }

    return cartProduct;
  }

  static async removeProduct(
    request: APIRequestContext,
    apiToken: string,
    payload: CartRemoveProductPayload,
  ): Promise<APIResponse> {

    return await request.post(
      `index.php?route=api/cart/remove&api_token=${encodeURIComponent(apiToken)}`, {
        form:payload
      }
    )
  }
}