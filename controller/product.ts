import { ProductModel } from "@/model/product";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    products: ProductTemplate[];
    currentProduct: ProductTemplate | null;
    loading: boolean;
    hasMore: boolean;
    error: string | null;
}

class ProductController {
    private model = new ProductModel();
    private state = observable<AppState>({
        products: [],
        currentProduct: null,
        loading: false,
        error: null,
        hasMore: true,
    });

    // Expose observables
    public products = this.state.products;
    public hasMore = this.state.hasMore;
    public currentProduct = this.state.currentProduct;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list(search: string, page: number, limit: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const products = await this.model.list(search, page, limit);
            let values = []
            if (page == 1) {
                values = products.productTemplates;
            }
            else {
                values = [...this.state.products.get(), ...products.productTemplates]
            }
            this.state.products.set(values)
            this.state.hasMore.set(values.length < products.totalProductTemplates)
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
            let values = []
            if (page == 1) {
                values = products.productTemplates;
            }
            else {
                values = [...this.state.products.get(), ...products.productTemplates];
            }
            this.state.products.set(values)
            this.state.hasMore.set(values.length < products.totalProductTemplates)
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
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(product: ProductTemplate) {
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
    async put(product: Partial<ProductTemplate>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(product, id);
            // Refresh the list after creation
            this.state.products.set(
                this.state.products.get().map(p => p.id === res.id ? { ...p, name: res.name, description: res.description } : p)
            );
            const current = this.state.currentProduct.get();
            if (current && current.id) {
                this.state.currentProduct.set({
                    ...current,
                    name: res.name,
                    description: res.description
                });
            }
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async putImages(images: string[], id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.putImages(images, id);
            // Refresh the list after creation
            this.state.products.set(
                this.state.products.get().map(p => p.id === id.toString() ? { ...p, image: res } : p)
            );
            const current = this.state.currentProduct.get();
            if (current && current.id) {
                this.state.currentProduct.set({
                    ...current,
                    images: res
                });
            }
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

    get observableState() {
        return {
            products: this.state.products,
            currentProduct: this.state.currentProduct,
            loading: this.state.loading,
            error: this.state.error,
            hasMore: this.state.hasMore,
        };
    }
    // Add similar methods for update and delete

    setCurrentProduct(product: ProductTemplate) {
        this.state.currentProduct.set(product);
    }
}

export const productController = new ProductController();