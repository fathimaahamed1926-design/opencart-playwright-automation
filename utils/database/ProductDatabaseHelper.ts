import { DatabaseHelper } from "./DatabaseHelper";

interface ProductIdRow {
  productId: number;
}

interface ProductDetailsRow {
  productName: string;
  metaTitle: string;
  model: string;
  price: number;
  quantity: number;
  status: number;
}

interface ProductOptionsRow {
  productOptionId:number,
  optionId:number,
  name:string,
  type:string,
  required:number
}

interface ProductOptionValuesRow {
  productOptionValueId:number,
  optionValueId:number,
  name:string,
  quantity:number,
  subtract:number
}

export interface ProductOption {
  productOptionId:number,
  optionId:number,
  name:string,
  type:string,
  required:boolean,
  values:ProductOptionValuesRow[]
}


export class ProductDatabaseHelper {
  static async getProductId(productName: string): Promise<number> {
    const rows = await DatabaseHelper.query<ProductIdRow>(
      `SELECT product_id AS productId FROM oc_product_description
     WHERE name = ?`,
      [productName]
    );
    if (rows.length === 0) {
      return 0;
    }

    return rows[0].productId;

  }

  static async getProductOptions(productName: string) : Promise<ProductOption[]> {

    const productId = await this.getProductId(productName);

    if(productId === 0){
      throw new Error(`There is no product with ${productName}`);
    }

    const options = await DatabaseHelper.query<ProductOptionsRow> (
      `SELECT 
        po.product_option_id AS productOptionId,
        po.option_id AS optionId,
        od.name,
        o.type,
        po.required
       FROM oc_product_option po
       INNER JOIN oc_option o
       ON po.option_id = o.option_id
       INNER JOIN oc_option_description od
       ON po.option_id = od.option_id
       WHERE po.product_id = ?
       AND od.language_id = 1
       ORDER By o.sort_order`,
       [productId]
    );

    const result: ProductOption[] = [];

    for(const option of options) {
      const values = await DatabaseHelper.query<ProductOptionValuesRow> (
        `SELECT 
          pov.product_option_value_id AS productOptionValueId,
          pov.option_value_id AS optionValueId,
          ovd.name,
          pov.quantity,
          pov.subtract
         FROM oc_product_option_value pov
         INNER JOIN oc_option_value_description ovd
         ON pov.option_value_id = ovd.option_value_id
         INNER JOIN oc_option_value ov
         ON pov.option_value_id = ov.option_value_id
         WHERE pov.product_id = ?
         AND pov.product_option_id = ?
         AND ovd.language_id = 1
         ORDER BY ov.sort_order`,
         [productId, option.productOptionId]
      );

      result.push({
        productOptionId: option.productOptionId,
        optionId: option.optionId,
        name: option.name,
        type: option.type,
        required: option.required === 1,
        values
      });
    }

    return result;
  }

  static async deleteProduct(productName: string): Promise<void> {
    const productId = await this.getProductId(productName);

    if (productId === 0) {
      return;
    }

    await DatabaseHelper.execute(
      `DELETE FROM oc_product_description
       WHERE product_id = ?`,
      [productId]
    );

    await DatabaseHelper.execute(
      `DELETE FROM oc_product_to_store
       WHERE product_id = ?`,
      [productId]
    );

    await DatabaseHelper.execute(
      `DELETE FROM oc_product_to_layout
       WHERE product_id = ?`,
      [productId]
    );

    await DatabaseHelper.execute(
      `DELETE FROM oc_product
       WHERE product_id = ?`,
      [productId]
    );
  }

  static async getProductDetails(productName: string): Promise<ProductDetailsRow | null> {

    const productDetails = await DatabaseHelper.query<ProductDetailsRow>(
      `SELECT 
        pd.name AS productName,
        pd.meta_title AS metaTitle,
        p.model,
        p.quantity,
        p.price,
        p.status
       FROM oc_product p
       INNER JOIN oc_product_description pd
       ON p.product_id = pd.product_id 
       WHERE pd.name = ? `,
      [productName]
    );

    if (productDetails.length == 0) {
      return null;
    }

    return productDetails[0];

  }

}