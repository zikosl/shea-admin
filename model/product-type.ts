import { FIND_ONE_PRODUCT, FIND_PRODUCT_TYPE_BY_CATEGORY, GET_ALL_CATEGORIES } from "@/api/queries";
import { client } from "@/client";

export class ProductTypeModel {
    // productType: ProductType | null;

    // constructor(productType: ProductType | null) {
    //     this.productType = productType
    // }


    async list(id: number): Promise<ProductType[]> {
        // client.request()
        try {
            const res: any = await client.request(FIND_PRODUCT_TYPE_BY_CATEGORY, {
                id
            })
            return res.findProductTypeByCategory;
        } catch (error) {
            throw new Error("Product Type Not found");
        }
    }
}