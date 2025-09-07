import { FIND_ONE_PRODUCT, GET_ALL_BRANDS, GET_ALL_CATEGORIES } from "@/api/queries";
import { client } from "@/client";

export class BrandModel {
    // brand: Brand | null;

    // constructor(brand: Brand | null) {
    //     this.brand = brand
    // }


    async list(): Promise<Brand[]> {
        // client.request()
        try {
            const res: any = await client.request(GET_ALL_BRANDS)
            return res.getAllBrands;
        } catch (error) {
            throw new Error("Brands Not found");
        }
    }
}