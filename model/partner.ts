import { CREATE_PARTNER, DELETE_PARTNER, UPDATE_PARTNER } from "@/api/mutations/partner";
import { FIND_MANY_PARTNERS, FIND_ONE_PARTNER } from "@/api/queries/partner";
import { GlobalService } from "./global";

export class PartnerModel extends GlobalService {
    // partner: Partner | null;

    // constructor(partner: Partner | null) {
    //     this.partner = partner
    // }


    async post(partner: PartnerData): Promise<Partner> {
        try {
            const res = await this.executeGraphQL<{ createPartner: Partner }>(CREATE_PARTNER, {
                ...partner
            })

            return res.createPartner;
        } catch (error) {
            throw new Error("Cannot create a partner");
        }
    }

    async put(partner: Partial<PartnerData>, id: number): Promise<Partner> {
        try {
            const res = await this.executeGraphQL<{ updatePartner: Partner }>(UPDATE_PARTNER, {
                id,
                ...partner
            })

            return res.updatePartner;
        } catch (error) {
            throw new Error("Cannot create a partner");
        }
    }
    async get(id: number): Promise<Partner> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_PARTNER, {
                id
            })
            return res.findOnePartner;
        } catch (error) {
            console.log(error)
            throw new Error("Partner Not found");
        }
    }
    async list(): Promise<PartnerResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_PARTNERS, {
                isFull: true,
                limit: 0,
                page: 0,
                search: ""
            })
            return res.findManyPartners;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }


    async delete(id: number): Promise<Partner> {
        try {
            const res = await this.executeGraphQL<{ deletePartner: Partner }>(DELETE_PARTNER, {
                id
            })
            return res.deletePartner;
        } catch (error) {
            throw new Error("Cannot delete a partner");
        }
    }
}