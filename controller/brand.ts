import { BrandModel } from "@/model/brand";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    brands: Brand[];
    currentBrand: Brand | null;
    loading: boolean;
    error: string | null;
}

class BrandController {
    private model = new BrandModel();
    private state = observable<AppState>({
        brands: [],
        currentBrand: null,
        loading: false,
        error: null
    });

    // Expose observables
    public brands = this.state.brands;
    public currentBrand = this.state.currentBrand;
    public loading = this.state.loading;
    public error = this.state.error;
    get() {
        return this.state.brands.get();
    }
    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const brands = await this.model.list();
            this.state.brands.set(brands);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    // Add similar methods for update and delete
}

export const brandController = new BrandController();