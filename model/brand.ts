import { CREATE_BRAND, DELETE_BRAND, UPDATE_BRAND } from "@/api/mutations/brand";
import { FIND_MANY_BRANDS, FIND_ONE_BRAND } from "@/api/queries/brand";
import { GlobalService } from "./global";

export class BrandModel extends GlobalService {
    // brand: Brand | null;

    // constructor(brand: Brand | null) {
    //     this.brand = brand
    // }


    async post(brand: Brand): Promise<Brand> {
        try {
            const res = await this.executeGraphQL<{ createBrand: Brand }>(CREATE_BRAND, {
                ...brand
            })
            return res.createBrand;
        } catch (error) {
            throw new Error("Cannot create a brand");
        }
    }
    async get(id: number): Promise<Brand> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_BRAND, {
                id
            })
            console.log(res)
            return res.findOneBrand;
        } catch (error) {
            console.log(error)
            throw new Error("Brand Not found");
        }
    }
    async list(): Promise<BrandResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_BRANDS, {
                isFull: true,
                limit: 0,
                page: 0,
                search: ""
            })
            return res.findManyBrands;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }

    async put(brand: Partial<Brand>, id: number): Promise<Brand> {
        try {
            const res = await this.executeGraphQL<{ updateBrand: Brand }>(UPDATE_BRAND, {
                id,
                ...brand
            })
            return res.updateBrand
        } catch (error) {
            throw new Error("Cannot update a brand");
        }
    }




    async delete(id: number): Promise<Brand> {
        try {
            const res = await this.executeGraphQL<{ deleteBrand: Brand }>(DELETE_BRAND, {
                id
            })
            return res.deleteBrand;
        } catch (error) {
            throw new Error("Cannot delete a brand");
        }
    }
}