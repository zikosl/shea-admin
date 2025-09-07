import { ProductModel } from "@/model/product";
import { observable } from "@legendapp/state";
import { productTypeController } from "./product-type";

// Define your state shape
interface AppState {
    products: Product[];
    currentProduct: Product | null;
    loading: boolean;
    error: string | null;
}

class ProductController {
    private model = new ProductModel();
    private state = observable<AppState>({
        products: [],
        currentProduct: null,
        loading: false,
        error: null
    });

    // Expose observables
    public products = this.state.products;
    public currentProduct = this.state.currentProduct;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list(search: string, page: number, limit: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const products = await this.model.list(search, page, limit);
            this.state.products.set(products.products);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async listById(id: number, {
        search, page, limit
    }: { search: string, page: number, limit: number }) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const products = await this.model.listById(id, { search, page, limit });
            if (page == 1) {
                this.state.products.set(products.products);
            }
            else {
                this.state.products.set([...this.state.products.get(), ...products.products]);
            }
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentProduct.set(null);

        try {
            const product = await this.model.get(id);
            this.state.currentProduct.set(product);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(product: Product) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(product);
            // Refresh the list after creation
            this.state.products.set([res, ...this.state.products.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(product: Partial<Product>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(product, id);
            // Refresh the list after creation
            this.state.products.set(
                this.state.products.get().map(p => p.id === res.id ? res : p)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async delete(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const res = await this.model.delete(id);

            this.state.products.set(
                this.state.products.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    // Add similar methods for update and delete
}

export const productController = new ProductController();