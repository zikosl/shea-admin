import { CREATE_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT, UPDATE_PRODUCT_IMAGES } from "@/api/mutations";
import { FIND_MANY_PRODUCTS, FIND_ONE_PRODUCT } from "@/api/queries";
import { GlobalService } from "./global";

export class ProductModel extends GlobalService {
    // product: Product | null;

    // constructor(product: Product | null) {
    //     this.product = product
    // }

    async post(product: ProductTemplateInput): Promise<ProductTemplate> {
        try {
            const res = await this.executeGraphQL<{ createProductTemplate: ProductTemplate }>(CREATE_PRODUCT, {
                ...product,
                images: {
                    images: product.images
                }
            })
            return res.createProductTemplate;
        } catch (error) {
            throw new Error("Cannot create a product");
        }
    }
    async get(id: number): Promise<ProductTemplate> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_PRODUCT, {
                id
            })
            console.log(res)
            return res.findOneProductTemplate;
        } catch (error) {
            console.log(error)
            throw new Error("Product Not found");
        }
    }
    async list(search: string, page: number, limit: number): Promise<ProductTemplateResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PRODUCTS, {
                search,
                page,
                limit
            })
            return res.findManyProductTemplates;
        } catch (error) {
            throw new Error("Products Not found");
        }
    }
    async listById(id: number, {
        search, page, limit
    }: { search: string, page: number, limit: number }): Promise<ProductTemplateResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PRODUCTS, {
                product_type_id: id,
                search,
                page,
                limit
            })
            return res.findManyProductTemplates;
        } catch (error) {
            throw new Error("Products Not found");
        }
    }

    async put(product: Partial<ProductTemplateInput>, id: number): Promise<ProductTemplate> {
        try {
            const res = await this.executeGraphQL<{ updateProductTemplate: ProductTemplate }>(UPDATE_PRODUCT, {
                id,
                ...product
            })
            return res.updateProductTemplate
        } catch (error) {
            throw new Error("Cannot update a product");
        }
    }


    async putImages(images: string[], id: number): Promise<ProductImage[]> {
        try {
            const res = await this.executeGraphQL<{ updateProductTemplateImages: ProductImage[] }>(UPDATE_PRODUCT_IMAGES, {
                id,
                images: {
                    images: images
                }
            })
            return res.updateProductTemplateImages
        } catch (error) {
            throw new Error("Cannot update a product");
        }
    }

    async delete(id: number): Promise<ProductTemplate> {
        try {
            const res = await this.executeGraphQL<{ deleteProductTemplate: ProductTemplate }>(DELETE_PRODUCT, {
                id
            })
            return res.deleteProductTemplate;
        } catch (error) {
            throw new Error("Cannot delete a product");
        }
    }

}