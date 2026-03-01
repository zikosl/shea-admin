import { CREATE_CATEGORY, DELETE_CATEGORY, UPDATE_CATEGORY } from "@/api/mutations/category";
import { FIND_MANY_CATEGORIES, FIND_ONE_CATEGORY } from "@/api/queries/category";
import { GlobalService } from "./global";

export class CategoryModel extends GlobalService {
    // category: Category | null;

    // constructor(category: Category | null) {
    //     this.category = category
    // }


    async post(category: Category): Promise<Category> {
        try {
            const res = await this.executeGraphQL<{ createCategory: Category }>(CREATE_CATEGORY, {
                ...category
            })
            return res.createCategory;
        } catch (error) {
            throw new Error("Cannot create a category");
        }
    }
    async get(id: number): Promise<Category> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_CATEGORY, {
                id
            })
            console.log(res)
            return res.findOneCategory;
        } catch (error) {
            console.log(error)
            throw new Error("Category Not found");
        }
    }
    async list(niche_id: number): Promise<CategoryResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_CATEGORIES, {
                search: "",
                limit: 0,
                page: 0,
                isFull: true,
                niche_id
            })
            return res.findManyCategories;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }

    async put(category: Partial<Category>, id: number): Promise<Category> {
        try {
            const res = await this.executeGraphQL<{ updateCategory: Category }>(UPDATE_CATEGORY, {
                id,
                ...category
            })
            return res.updateCategory
        } catch (error) {
            throw new Error("Cannot update a category");
        }
    }




    async delete(id: number): Promise<Category> {
        try {
            const res = await this.executeGraphQL<{ deleteCategory: Category }>(DELETE_CATEGORY, {
                id
            })
            return res.deleteCategory;
        } catch (error) {
            throw new Error("Cannot delete a category");
        }
    }
}