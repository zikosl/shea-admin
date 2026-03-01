import { CREATE_ATTRIBUTE, DELETE_ATTRIBUTE } from "@/api/mutations/attribute";
import { FIND_MANY_ATTRIBUTES, FIND_ONE_ATTRIBUTE } from "@/api/queries/attribute";
import { GlobalService } from "./global";

export class AttributeModel extends GlobalService {
    // Attribute: Attribute | null;

    // constructor(Attribute: Attribute | null) {
    //     this.Attribute = Attribute
    // }


    async post(attribute: Attribute): Promise<Attribute> {
        try {
            const res = await this.executeGraphQL<{ createAttribute: Attribute }>(CREATE_ATTRIBUTE, {
                ...attribute
            })

            return res.createAttribute;
        } catch (error) {
            throw new Error("Cannot create a Attribute");
        }
    }
    async get(id: number): Promise<Attribute> {
        try {
            const res: any = await this.executeGraphQL(FIND_ONE_ATTRIBUTE, {
                id
            })
            console.log(res)
            return res.findOneAttribute;
        } catch (error) {
            console.log(error)
            throw new Error("Attribute Not found");
        }
    }
    async list(): Promise<AttributeResult> {
        try {
            const res: any = await this.executeGraphQL(FIND_MANY_ATTRIBUTES, {
                isFull: true,
                limit: 0,
                page: 0,
                search: ""
            })
            return res.findManyAttributes;
        } catch (error) {
            throw new Error("Categories Not found");
        }
    }


    async delete(id: number): Promise<Attribute> {
        try {
            const res = await this.executeGraphQL<{ deleteAttribute: Attribute }>(DELETE_ATTRIBUTE, {
                id
            })
            return res.deleteAttribute;
        } catch (error) {
            throw new Error("Cannot delete a Attribute");
        }
    }
}