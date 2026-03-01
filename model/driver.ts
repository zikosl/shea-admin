import { CREATE_DRIVER, DELETE_DRIVER, UPDATE_DRIVER } from "@/api/mutations/driver";
import { FIND_MANY_DRIVERS, FIND_ONE_DRIVER } from "@/api/queries/driver";
import { GlobalService } from "./global";

export class DriverModel extends GlobalService {
    // driver: Driver | null;

    // constructor(driver: Driver | null) {
    //     this.driver = driver
    // }


    async post(driver: Driver): Promise<Driver> {
        try {
            const res = await this.executeGraphQL<{ createDriver: Driver }>(CREATE_DRIVER, {
                ...driver
            })

            return res.createDriver;
        } catch (error) {
            throw new Error("Cannot create a driver");
        }
    }

    async put(driver: Partial<Driver>, id): Promise<Driver> {
        try {
            const res = await this.executeGraphQL<{ updateDriver: Driver }>(UPDATE_DRIVER, {
                id,
                ...driver
            })

            return res.updateDriver;
        } catch (error) {
            throw new Error("Cannot create a driver");
        }
    }
    async get(id: number): Promise<Driver> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_DRIVER, {
                id
            })
            return res.findOneDriver;
        } catch (error) {
            console.log(error)
            throw new Error("Driver Not found");
        }
    }
    async list(): Promise<DriverResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_DRIVERS, {
                isFull: true,
                limit: 0,
                page: 0,
                search: ""
            })
            return res.findManyDrivers;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }


    async delete(id: number): Promise<Driver> {
        try {
            const res = await this.executeGraphQL<{ deleteDriver: Driver }>(DELETE_DRIVER, {
                id
            })
            return res.deleteDriver;
        } catch (error) {
            throw new Error("Cannot delete a driver");
        }
    }
}