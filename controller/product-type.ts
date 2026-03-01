import { ProductTypeModel } from "@/model/product-type";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    productTypes: ProductType[];
    currentProductType: ProductType | null;
    loading: boolean;
    error: string | null;
}

class ProductTypeController {
    private model = new ProductTypeModel();
    private state = observable<AppState>({
        productTypes: [],
        currentProductType: null,
        loading: false,
        error: null
    });

    // Expose observables
    public productTypes = this.state.productTypes;
    public currentProductType = this.state.currentProductType;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list(category_id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const productTypes = await this.model.list(category_id);
            this.state.productTypes.set(productTypes.productTypes);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentProductType(productType: ProductType) {
        this.state.currentProductType.set(productType);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentProductType.set(null);
        try {
            const productType = await this.model.get(id);
            this.state.currentProductType.set(productType);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(productType: ProductType) {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            let res = await this.model.post(productType);
            // Refresh the list after creation
            this.state.productTypes.set([res, ...this.state.productTypes.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(productType: Partial<ProductType>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(productType, id);
            // Refresh the list after creation
            this.state.productTypes.set(
                this.state.productTypes.get().map(p => p.id === res.id ? { ...p, name: res.name, name_ar: res.name_ar } : p)
            );
            const current = this.state.currentProductType.get();
            if (current)
                this.state.currentProductType.set({ ...current, name: res.name, name_ar: res.name_ar });
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    get observableState() {
        return {
            productTypes: this.state.productTypes,
            currentProductType: this.state.currentProductType,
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

            this.state.productTypes.set(
                this.state.productTypes.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const productTypeController = new ProductTypeController();