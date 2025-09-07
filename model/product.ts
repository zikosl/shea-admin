import { CREATE_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT } from "@/api/mutations";
import { FIND_MANY_PRODUCTS, FIND_ONE_PRODUCT, FIND_PRODUCT_BY_PRODUCT_TYPE } from "@/api/queries";
import { client } from "@/client";
import { GlobalService } from "./global";

export class ProductModel extends GlobalService {
    // product: Product | null;

    // constructor(product: Product | null) {
    //     this.product = product
    // }

    async post(product: Product): Promise<Product> {
        try {
            const res = await this.executeGraphQL<{ createProduct: Product }>(CREATE_PRODUCT, {
                ...product
            })
            return res.createProduct;
        } catch (error) {
            throw new Error("Cannot create a product");
        }
    }
    async get(id: number): Promise<Product> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_PRODUCT, {
                id
            })
            return res.findOneProduct;
        } catch (error) {
            throw new Error("Product Not found");
        }
    }
    async list(search: string, page: number, limit: number): Promise<ProductResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PRODUCTS, {
                search,
                page,
                limit
            })
            return res.findManyProducts;
        } catch (error) {
            throw new Error("Products Not found");
        }
    }
    async listById(id: number, {
        search, page, limit
    }: { search: string, page: number, limit: number }): Promise<ProductResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_PRODUCT_BY_PRODUCT_TYPE, {
                id,
                search,
                page,
                limit
            })
            return res.findProductsByProductType;
        } catch (error) {
            throw new Error("Products Not found");
        }
    }

    async put(product: Partial<Product>, id: number): Promise<Product> {
        try {
            const res = await this.executeGraphQL<{ updateProduct: Product }>(UPDATE_PRODUCT, {
                id,
                ...product
            })
            return res.updateProduct
        } catch (error) {
            throw new Error("Cannot update a product");
        }
    }
    async delete(id: number): Promise<Product> {
        try {
            const res = await this.executeGraphQL<{ deleteProduct: Product }>(DELETE_PRODUCT, {
                id
            })
            return res.deleteProduct;
        } catch (error) {
            throw new Error("Cannot delete a product");
        }
    }

}