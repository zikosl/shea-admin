import { NicheModel } from "@/model/niche";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    niches: Niche[];
    currentNiche: Niche | null;
    loading: boolean;
    error: string | null;
}

class NicheController {
    private model = new NicheModel();
    private state = observable<AppState>({
        niches: [],
        currentNiche: null,
        loading: false,
        error: null
    });

    // Expose observables
    public niches = this.state.niches;
    public currentNiche = this.state.currentNiche;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const niches = await this.model.list();
            this.state.niches.set(niches.niches);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentNiche(niche: Niche) {
        this.state.currentNiche.set(niche);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentNiche.set(null);
        try {
            const niche = await this.model.get(id);
            this.state.currentNiche.set(niche);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(niche: Niche) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(niche);
            // Refresh the list after creation
            this.state.niches.set([res, ...this.state.niches.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    async put(niche: Partial<Niche>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(niche, id);
            // Refresh the list after creation
            this.state.niches.set(
                this.state.niches.get().map(p => p.id === res.id ? { ...p, name: res.name, name_ar: res.name_ar, image: res.image } : p)
            );
            const current = this.state.currentNiche.get();
            if (current)
                this.state.currentNiche.set({ ...current, name: res.name, name_ar: res.name_ar, image: res.image });
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
    get observableState() {
        return {
            niches: this.state.niches,
            currentNiche: this.state.currentNiche,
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

            this.state.niches.set(
                this.state.niches.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const nicheController = new NicheController();