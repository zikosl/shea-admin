import { CREATE_PRODUCT_TYPE, DELETE_PRODUCT_TYPE, UPDATE_PRODUCT_TYPE } from "@/api/mutations/product-type";
import { FIND_MANY_PRODUCT_TYPES, FIND_ONE_PRODUCT_TYPE } from "@/api/queries/product-type";
import { GlobalService } from "./global";

export class ProductTypeModel extends GlobalService {
    // productType: ProductType | null;

    // constructor(productType: ProductType | null) {
    //     this.productType = productType
    // }


    async post(productType: ProductType): Promise<ProductType> {
        try {
            const res = await this.executeGraphQL<{ createProductType: ProductType }>(CREATE_PRODUCT_TYPE, {
                ...productType
            })
            return res.createProductType;
        } catch (error) {
            throw new Error("Cannot create a productType");
        }
    }
    async get(id: number): Promise<ProductType> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_PRODUCT_TYPE, {
                id
            })
            console.log(res)
            return res.findOneProductType;
        } catch (error) {
            console.log(error)
            throw new Error("ProductType Not found");
        }
    }
    async list(category_id: number): Promise<ProductTypeResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PRODUCT_TYPES, {
                category_id,
                isFull: true,
                search: "",
                limit: 0,
                page: 0
            })
            return res.findManyProductTypes;
        } catch (error) {
            throw new Error("Sub Category Not found");
        }
    }

    async put(productType: Partial<ProductType>, id: number): Promise<ProductType> {
        try {
            const res = await this.executeGraphQL<{ updateProductType: ProductType }>(UPDATE_PRODUCT_TYPE, {
                id,
                ...productType
            })
            return res.updateProductType
        } catch (error) {
            throw new Error("Cannot update a productType");
        }
    }




    async delete(id: number): Promise<ProductType> {
        try {
            const res = await this.executeGraphQL<{ deleteProductType: ProductType }>(DELETE_PRODUCT_TYPE, {
                id
            })
            return res.deleteProductType;
        } catch (error) {
            throw new Error("Cannot delete a productType");
        }
    }
}