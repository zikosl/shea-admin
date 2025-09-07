import { CategoryModel } from "@/model/category";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    categories: Category[];
    currentCategory: Category | null;
    loading: boolean;
    error: string | null;
}

class CategoryController {
    private model = new CategoryModel();
    private state = observable<AppState>({
        categories: [],
        currentCategory: null,
        loading: false,
        error: null
    });

    // Expose observables
    public categories = this.state.categories;
    public currentCategory = this.state.currentCategory;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    get() {
        return this.categories.get()
    }

    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const categories = await this.model.list();
            this.state.categories.set(categories);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentCategory(category: Category) {
        this.state.currentCategory.set(category);
    }

    // Add similar methods for update and delete
}

export const categoryController = new CategoryController();