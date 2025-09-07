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
    get() {
        return this.productTypes.get();
    }
    // Actions
    async list(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const productTypes = await this.model.list(id);
            this.state.productTypes.set(productTypes);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    setCurrentProductType(productType: ProductType) {
        this.state.currentProductType.set(productType);
    }
    // Add similar methods for update and delete
}

export const productTypeController = new ProductTypeController();