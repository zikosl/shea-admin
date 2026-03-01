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

    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const brands = await this.model.list();
            this.state.brands.set(brands.brands);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentBrand(brand: Brand) {
        this.state.currentBrand.set(brand);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentBrand.set(null);
        try {
            const brand = await this.model.get(id);
            this.state.currentBrand.set(brand);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(brand: Brand) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(brand);
            // Refresh the list after creation
            this.state.brands.set([res, ...this.state.brands.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(brand: Partial<Brand>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(brand, id);
            // Refresh the list after creation
            this.state.brands.set(
                this.state.brands.get().map(p => p.id === res.id ? { ...p, name: res.name, image: res.image } : p)
            );
            const current = this.state.currentBrand.get();
            if (current)
                this.state.currentBrand.set({ ...current, name: res.name, image: res.image });
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    get observableState() {
        return {
            brands: this.state.brands,
            currentBrand: this.state.currentBrand,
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

            this.state.brands.set(
                this.state.brands.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const brandController = new BrandController();