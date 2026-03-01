import { DriverModel } from "@/model/driver";
import { observable } from "@legendapp/state";

// Define your state shape
interface AppState {
    drivers: Driver[];
    currentDriver: Driver | null;
    loading: boolean;
    error: string | null;
}

class DriverController {
    private model = new DriverModel();
    private state = observable<AppState>({
        drivers: [],
        currentDriver: null,
        loading: false,
        error: null
    });

    // Expose observables
    public drivers = this.state.drivers;
    public currentDriver = this.state.currentDriver;
    public loading = this.state.loading;
    public error = this.state.error;


    // Actions
    async list() {
        this.state.loading.set(true);
        this.state.error.set(null);
        try {
            const drivers = await this.model.list();
            this.state.drivers.set(drivers.drivers);
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    setCurrentDriver(driver: Driver) {
        this.state.currentDriver.set(driver);
    }

    async get(id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);
        this.state.currentDriver.set(null);
        try {
            const driver = await this.model.get(id);
            this.state.currentDriver.set(driver);
        } catch (err: any) {
            console.log(err)
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }


    async put(driver: Partial<Driver>, id: number) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.put(driver, id);
            // Refresh the list after creation
            this.state.drivers.set(
                this.state.drivers.get().map(p => p.id === res.id ? res : p)
            );
            this.setCurrentDriver(res)
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    async post(driver: Driver) {
        this.state.loading.set(true);
        this.state.error.set(null);

        try {
            let res = await this.model.post(driver);
            // Refresh the list after creation
            this.state.drivers.set([res, ...this.state.drivers.get()])
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }

    get observableState() {
        return {
            drivers: this.state.drivers,
            currentDriver: this.state.currentDriver,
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

            this.state.drivers.set(
                this.state.drivers.get().filter(p => p.id !== res.id)
            );
        } catch (err: any) {
            this.state.error.set(err.message);
        } finally {
            this.state.loading.set(false);
        }
    }
}
export const driverController = new DriverController();