import { CREATE_NICHE, DELETE_NICHE, UPDATE_NICHE } from "@/api/mutations/niche";
import { FIND_MANY_NICHES, FIND_ONE_NICHE } from "@/api/queries/niche";
import { GlobalService } from "./global";

export class NicheModel extends GlobalService {
    // niche: Niche | null;

    // constructor(niche: Niche | null) {
    //     this.niche = niche
    // }


    async post(niche: Niche): Promise<Niche> {
        try {
            const res = await this.executeGraphQL<{ createNiche: Niche }>(CREATE_NICHE, {
                ...niche
            })
            return res.createNiche;
        } catch (error) {
            throw new Error("Cannot create a niche");
        }
    }
    async get(id: number): Promise<Niche> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_NICHE, {
                id
            })
            console.log(res)
            return res.findOneNiche;
        } catch (error) {
            console.log(error)
            throw new Error("Niche Not found");
        }
    }
    async list(): Promise<NicheResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_NICHES, {
                search: "",
                limit: 0,
                page: 0,
                isFull: true,
            })
            return res.findManyNiches;
        } catch (error) {
            throw new Error("Niches Not found");
        }
    }

    async put(niche: Partial<Niche>, id: number): Promise<Niche> {
        try {
            const res = await this.executeGraphQL<{ updateNiche: Niche }>(UPDATE_NICHE, {
                id,
                ...niche
            })
            return res.updateNiche
        } catch (error) {
            throw new Error("Cannot update a niche");
        }
    }




    async delete(id: number): Promise<Niche> {
        try {
            const res = await this.executeGraphQL<{ deleteNiche: Niche }>(DELETE_NICHE, {
                id
            })
            return res.deleteNiche;
        } catch (error) {
            throw new Error("Cannot delete a niche");
        }
    }
}