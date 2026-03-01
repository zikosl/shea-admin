import { AttributeModel } from "@/model/attribute";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    attributes: Attribute[];
    currentAttribute: Attribute | null;
    loading: boolean;
    error: string | null;
}

class AttributeController {
    private model = new AttributeModel();
    private state = observable<AppState>({
        attributes: [],
        currentAttribute: null,
        loading: false,
        error: null
    });

    // Expose observables
    public attributes = this.state.attributes;
    public currentAttribute = this.state.currentAttribute;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const attributes = await this.model.list();
            this.state.attributes.set(attributes.attributes);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentAttribute(attributes: Attribute) {
        this.state.currentAttribute.set(attributes);
    }

    getbyId(id: string): Attribute | undefined {
        let item = this.state.attributes.get().find(v => v.id == id)
        return item
    }
    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentAttribute.set(null);
        try {
            const Attribute = await this.model.get(id);
            this.state.currentAttribute.set(Attribute);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(attributes: Attribute) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(attributes);
            // Refresh the list after creation
            this.state.attributes.set([res, ...this.state.attributes.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    get observableState() {
        return {
            attributes: this.state.attributes,
            currentAttribute: this.state.currentAttribute,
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

            this.state.attributes.set(
                this.state.attributes.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const attributeController = new AttributeController();