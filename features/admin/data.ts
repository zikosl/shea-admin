import { GlobalService } from '@/model/global';

export type Section = 'partners' | 'drivers' | 'niches' | 'categories' | 'product-types' | 'brands' | 'products';
export type Entry = {
  id: number;
  name?: string;
  name_ar?: string;
  companyName?: string;
  firstname?: string;
  lastname?: string;
  image?: string;
  avatar?: string;
  description?: string;
  niche_id?: number;
  brand_id?: number;
  product_type_id?: number;
  user?: { email?: string };
  niches?: { niche_id: number; niche?: { name: string } }[];
  images?: ({ url?: string | null } | null)[];
};

type Definition = { label: string; plural: string; singular: string; fields: string; count: string };
export const definitions: Record<Section, Definition> = {
  partners: { label: 'Partners', plural: 'Partners', singular: 'Partner', fields: 'id companyName avatar user { email } niches { niche_id niche { name } }', count: 'totalPartners' },
  drivers: { label: 'Drivers', plural: 'Drivers', singular: 'Driver', fields: 'id firstname lastname user { email }', count: 'totalDrivers' },
  niches: { label: 'Niches', plural: 'Niches', singular: 'Niche', fields: 'id name name_ar image', count: 'totalNiches' },
  categories: { label: 'Categories', plural: 'Categories', singular: 'Category', fields: 'id name name_ar image', count: 'totalCategories' },
  'product-types': { label: 'Product types', plural: 'ProductTypes', singular: 'ProductType', fields: 'id name name_ar', count: 'totalProductTypes' },
  brands: { label: 'Brands', plural: 'Brands', singular: 'Brand', fields: 'id name name_ar image niche_id', count: 'totalBrands' },
  products: { label: 'Products', plural: 'ProductTemplates', singular: 'ProductTemplate', fields: 'id name description brand_id product_type_id images { url }', count: 'totalProductTemplates' },
};
export const isSection = (value: string): value is Section => Object.prototype.hasOwnProperty.call(definitions, value);
export const entryName = (item: Entry) => item.companyName || [item.firstname, item.lastname].filter(Boolean).join(' ') || item.name || `#${item.id}`;
export const entryImage = (item: Entry) => item.image || item.avatar || item.images?.find(image => image?.url)?.url || '';

class AdminData extends GlobalService {
  request<T>(query: string, variables?: object) { return this.executeGraphQL<T>(query, variables); }

  async list(section: Section, page = 1, search = '', nicheId?: number, categoryId?: number) {
    const d = definitions[section];
    const args = section === 'categories' ? ', niche_id: $nicheId' : section === 'product-types' ? ', category_id: $categoryId' : '';
    const variable = section === 'categories' ? ', $nicheId: Int' : section === 'product-types' ? ', $categoryId: Int' : '';
    const query = `query AdminList($page: Int!, $limit: Int!, $search: String${variable}) {
      findMany${d.plural}(page: $page, limit: $limit, search: $search${args}) {
        items: ${section === 'product-types' ? 'productTypes' : section === 'products' ? 'productTemplates' : section} { ${d.fields} }
        total: ${d.count}
      }
    }`;
    const data = await this.request<Record<string, { items: Entry[]; total: number }>>(query, { page, limit: 20, search, ...(nicheId ? { nicheId } : {}), ...(categoryId ? { categoryId } : {}) });
    return data[`findMany${d.plural}`];
  }

  async get(section: Section, id: number) {
    const d = definitions[section];
    const key = `findOne${d.singular}`;
    const data = await this.request<Record<string, Entry | null>>(
      `query AdminEntry($id: Int!) { ${key}(id: $id) { ${d.fields} } }`, { id });
    return data[key];
  }

  async mutate(name: string, document: string, variables: object) {
    const result = await this.request<Record<string, unknown>>(document, variables);
    if (!result[name]) throw new Error('The server did not return a result.');
    return result[name];
  }
}
export const adminData = new AdminData();

export const dispatchQuery = `query AdminDispatch {
  adminDispatchBoard {
    generatedAt
    orders { orderId deliveryId status createdAt total partnerName clientName clientPhone destinationAddress assignedDriverId needsAttention items { id name quantity price } }
    drivers { userId name online isAvailable state activeDeliveryCount }
  }
}`;
export type DispatchOrder = { orderId: number; deliveryId: number; status: string; createdAt: string; total: number; partnerName: string; clientName: string; clientPhone?: string; destinationAddress?: string; assignedDriverId?: number; needsAttention: boolean; items: { id: number; name: string; quantity: number; price: number }[] };
export type DispatchDriver = { userId: number; name: string; online: boolean; isAvailable: boolean; state: string; activeDeliveryCount: number };
export type DispatchBoard = { generatedAt: string; orders: DispatchOrder[]; drivers: DispatchDriver[] };
export async function loadBoard() {
  return (await adminData.request<{ adminDispatchBoard: DispatchBoard }>(dispatchQuery)).adminDispatchBoard;
}


