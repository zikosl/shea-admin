import { FIND_ONE_PRODUCT, GET_ALL_CATEGORIES } from "@/api/queries";
import { client } from "@/client";

export class CategoryModel {
    // category: Category | null;

    // constructor(category: Category | null) {
    //     this.category = category
    // }


    async list(): Promise<Category[]> {
        // client.request()
        try {
            const res: any = await client.request(GET_ALL_CATEGORIES)
            return res.getAllCategories;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }
}