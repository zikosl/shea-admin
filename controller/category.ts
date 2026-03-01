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
    async list(niche_id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const categories = await this.model.list(niche_id);
            this.state.categories.set(categories.categories);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentCategory(category: Category) {
        this.state.currentCategory.set(category);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentCategory.set(null);
        try {
            const category = await this.model.get(id);
            this.state.currentCategory.set(category);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(category: Category) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(category);
            // Refresh the list after creation
            this.state.categories.set([res, ...this.state.categories.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(category: Partial<Category>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(category, id);
            // Refresh the list after creation
            this.state.categories.set(
                this.state.categories.get().map(p => p.id === res.id ? { ...p, name: res.name, name_ar: res.name_ar, image: res.image } : p)
            );
            const current = this.state.currentCategory.get();
            if (current)
                this.state.currentCategory.set({ ...current, name: res.name, name_ar: res.name_ar, image: res.image });
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    get observableState() {
        return {
            categories: this.state.categories,
            currentCategory: this.state.currentCategory,
            loading: this.state.loading,
            error: this.state.error,
        };
        // Add similar methods for update and delete
    }
    async delete(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const res = await this.model.delete(id);

            this.state.categories.set(
                this.state.categories.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const categoryController = new CategoryController();