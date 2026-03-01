import { PartnerModel } from "@/model/partner";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    partners: Partner[];
    currentPartner: Partner | null;
    loading: boolean;
    error: string | null;
}

class PartnerController {
    private model = new PartnerModel();
    private state = observable<AppState>({
        partners: [],
        currentPartner: null,
        loading: false,
        error: null
    });

    // Expose observables
    public partners = this.state.partners;
    public currentPartner = this.state.currentPartner;
    public loading = this.state.loading;
    public error = this.state.error;


    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const partners = await this.model.list();
            this.state.partners.set(partners.partners);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentPartner(partner: Partner) {
        this.state.currentPartner.set(partner);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentPartner.set(null);
        try {
            const partner = await this.model.get(id);
            this.state.currentPartner.set(partner);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }


    async put(partner: Partial<PartnerData>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            let res = await this.model.put(partner, id);
            // Refresh the list after creation
            this.state.partners.set(
                this.state.partners.get().map(p => p.id === res.id ? res : p)
            );
            this.setCurrentPartner(res)
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(partner: PartnerData) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(partner);
            // Refresh the list after creation
            console.log(res)
            this.state.partners.set([res, ...this.state.partners.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    get observableState() {
        return {
            partners: this.state.partners,
            currentPartner: this.state.currentPartner,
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

            this.state.partners.set(
                this.state.partners.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const partnerController = new PartnerController();