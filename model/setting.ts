import { CREATE_PRICING, CREATE_SCHEDULE, DELETE_SCHEDULE } from "@/api/mutations/setting";
import { FIND_MANY_PRICING, FIND_MANY_SCHEDULE } from "@/api/queries/setting";
import { GlobalService } from "./global";

export class SettingModel extends GlobalService {
    // niche: Setting | null;

    // constructor(niche: Setting | null) {
    //     this.niche = niche
    // }


    async postPrice(pricing: { name: PricingName, price: number }): Promise<Pricing> {
        try {
            const res = await this.executeGraphQL<{ upsertPricing: Pricing }>(CREATE_PRICING, {
                ...pricing
            })
            return res.upsertPricing;
        } catch (error) {
            throw new Error("Cannot create a Pricing");
        }
    }

    async postSchedule(schedule: { time: string }): Promise<Schedule> {
        try {
            const res = await this.executeGraphQL<{ createSchedule: Schedule }>(CREATE_SCHEDULE, {
                ...schedule
            })
            return res.createSchedule;
        } catch (error) {
            throw new Error("Cannot create a Schedule");
        }
    }


    async listPricing(): Promise<Pricing[]> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PRICING)
            return res.findManyPricing;
        } catch (error) {
            throw new Error("Settings Not found");
        }
    }

    async listSchedule(): Promise<Schedule[]> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_SCHEDULE)
            return res.findManySchedule;
        } catch (error) {
            throw new Error("Settings Not found");
        }
    }

    async deleteSchedule(id: number): Promise<Schedule> {
        try {
            const res = await this.executeGraphQL<{ deleteSchedule: Schedule }>(DELETE_SCHEDULE, {
                id
            })
            return res.deleteSchedule;
        } catch (error) {
            throw new Error("Cannot delete a schedule");
        }
    }
}