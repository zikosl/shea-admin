import { CREATE_VARIANT, UPDATE_VARIANT } from "@/api/mutations";
import { FIND_MANY_VARIANTS, FIND_ONE_VARIANT } from "@/api/queries";
import { GlobalService } from "./global";

export class VariantModel extends GlobalService {
    // product: Variant | null;

    // constructor(product: Variant | null) {
    //     this.product = product
    // }

    async post(productId: number, data: VariantInputForm[]): Promise<ProductAttribute[]> {
        try {
            const res = await this.executeGraphQL<{ createVariant: ProductAttribute[] }>(CREATE_VARIANT, {
                productId,
                data
            })
            return res.createVariant;
        } catch (error) {
            throw new Error("Cannot create a product");
        }
    }
    async get(id: number): Promise<Variant> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_VARIANT, {
                id
            })
            return res.findOneVariant;
        } catch (error) {
            throw new Error("Variant Not found");
        }
    }
    async list(productId: number, search: string, page: number, limit: number): Promise<VariantResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_VARIANTS, {
                productId,
                search,
                page,
                limit
            })
            return res.findManyVariants;
        } catch (error) {
            throw new Error("Variants Not found");
        }
    }

    async put(variant: Partial<VariantInput>, id: number): Promise<Variant> {
        try {
            console.log(variant, id)
            const res = await this.executeGraphQL<{ updateVariant: Variant }>(UPDATE_VARIANT, {
                id,
                data: variant
            })
            return res.updateVariant
        } catch (error) {

            throw new Error("Cannot update a variant");
        }
    }



    async delete(id: number)/*: Promise<Variant>*/ {

    }

}