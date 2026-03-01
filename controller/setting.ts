import { SettingModel } from "@/model/setting";
import { observable } from "@legendapp/state";


// Define your state shape
interface AppState {
    pricing: {
        pricings: Pricing[];
        currentPricing: Pricing | null
    };
    schedule: {
        schedules: Schedule[];
        currentSchedule: Schedule | null
    };
    loading: boolean;
    error: string | null;
}

class SettingController {
    private model = new SettingModel();
    private state = observable<AppState>({
        pricing: {
            pricings: [],
            currentPricing: null
        },
        schedule: {
            schedules: [],
            currentSchedule: null
        },
        loading: false,
        error: null
    });

    // Expose observables
    public schedules = this.state.schedule.schedules;
    public currentSchedule = this.state.schedule.currentSchedule;
    public pricings = this.state.pricing.pricings;
    public currentPricing = this.state.pricing.currentPricing;
    public loading = this.state.loading;
    public error = this.state.error;

    // Actions
    async listPricing() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const pricing = await this.model.listPricing();
            this.state.pricing.pricings.set(pricing);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async listSchedules() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const schedule = await this.model.listSchedule();
            this.state.schedule.schedules.set(schedule);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentPricing(pricing: Pricing) {
        this.state.pricing.currentPricing.set(pricing);
    }

    setCurrentSchedule(schedule: Schedule) {
        this.state.schedule.currentSchedule.set(schedule);
    }



    async postPricing(data: { name: PricingName, price: number }) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {

            let res = await this.model.postPrice(data);
            // Refresh the list after creation
            this.state.pricing.pricings.set(prev =>
                prev.some(i => i.name === res.name)
                    ? prev.map(i =>
                        i.name === res.name ? { ...i, ...res } : i
                    )
                    : [...prev, res])
            return res
        } catch (err: any) {
            this.state.error.set(err.message);
            throw err;
        } finally {
            this.state.loading.set(false);
        }
    }

    async postSchedule(data: { time: string }) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {

            let res = await this.model.postSchedule(data);
            // Refresh the list after creation
            this.state.schedule.schedules.set(prev => [...prev, res])
            return res
        } catch (err: any) {
            this.state.error.set(err.message);
            throw err;
        } finally {
            this.state.loading.set(false);
        }
    }

    async deleteSchedule(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            const res = await this.model.deleteSchedule(id);

            this.state.schedule.schedules.set(
                this.state.schedule.schedules.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const settingController = new SettingController();