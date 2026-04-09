import { VariantModel } from "@/model/variant";
import { observable } from "@legendapp/state";
import { productController } from "./product";

// Define your state shape
interface AppState {
    variants: Variant[];
    currentVariant: Variant | null;
    loading: boolean;
    hasMore: boolean;
    error: string | null;
}

class VariantController {
    private model = new VariantModel();
    private state = observable<AppState>({
        variants: [],
        currentVariant: null,
        loading: false,
        error: null,
        hasMore: true,
    });

    // Expose observables
    public variants = this.state.variants;
    public hasMore = this.state.hasMore;
    public currentVariant = this.state.currentVariant;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list(productId: number, { search, page, limit }: { search: string, page: number, limit: number }) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const variants = await this.model.list(productId, search, page, limit);
            let values = []
            if (page === 1) {
                values = variants.variants;
            }
            else {
                values = [...this.state.variants.get(), ...variants.variants]
            }
            this.state.variants.set(values)
            this.state.hasMore.set(values.length < variants.totalVariants)
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }



    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentVariant.set(null);

        try {
            const variant = await this.model.get(id);
            this.state.currentVariant.set(variant);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(productId: number, data: VariantInputForm[]) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const res = await this.model.post(productId, data);
            const product = productController.currentProduct.get();
            if (product) {
                productController.setCurrentProduct({
                    ...product,
                    variants: [...(product.variants ?? []), ...res],
                });
            }
            return res;
        } catch (err: any) {
            this.state.error.set(err.message);
            throw err;
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(variant: Partial<VariantInput>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(variant, id);
            // Refresh the list after creation
            this.state.variants.set(
                this.state.variants.get().map(p => p.id === res.id ? { ...p, name: res.name, images: res.images, sku: res.sku } : p)
            );
            const variantValue = this.state.currentVariant.get();
            if (variantValue)
                this.state.currentVariant.set({ ...variantValue, name: res.name, images: res.images, sku: res.sku });
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }



    get observableState() {
        return {
            variants: this.state.variants,
            currentVariant: this.state.currentVariant,
            loading: this.state.loading,
            error: this.state.error,
            hasMore: this.state.hasMore,
        };
        // Add similar methods for update and delete
    }

    // async delete(id: number) {
    //     this.state.loading.set(true);
    //     this.state.error.set(null);

    //     try {
    //         const res = await this.model.delete(id);

    //         this.state.variants.set(
    //             this.state.variants.get().filter(p => p.id !== res.id)
    //         );
    //     } catch (err: any) {
    //         this.state.error.set(err.message);
    //     } finally {
    //         this.state.loading.set(false);
    //     }
    // }

    // Add similar methods for update and delete
}

export const variantController = new VariantController();
