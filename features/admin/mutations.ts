import { CREATE_PARTNER, UPDATE_PARTNER } from '@/api/mutations/partner';
import { CREATE_DRIVER, UPDATE_DRIVER } from '@/api/mutations/driver';
import { CREATE_NICHE, UPDATE_NICHE } from '@/api/mutations/niche';
import { CREATE_CATEGORY, UPDATE_CATEGORY } from '@/api/mutations/category';
import { CREATE_PRODUCT_TYPE, UPDATE_PRODUCT_TYPE } from '@/api/mutations/product-type';
import { CREATE_BRAND, UPDATE_BRAND } from '@/api/mutations/brand';
import { CREATE_PRODUCT, UPDATE_PRODUCT } from '@/api/mutations/product';
import { adminData, definitions, type Section } from './data';

const mutations = {
  partners: [CREATE_PARTNER, UPDATE_PARTNER, 'createPartner', 'updatePartner'],
  drivers: [CREATE_DRIVER, UPDATE_DRIVER, 'createDriver', 'updateDriver'],
  niches: [CREATE_NICHE, UPDATE_NICHE, 'createNiche', 'updateNiche'],
  categories: [CREATE_CATEGORY, UPDATE_CATEGORY, 'createCategory', 'updateCategory'],
  'product-types': [CREATE_PRODUCT_TYPE, UPDATE_PRODUCT_TYPE, 'createProductType', 'updateProductType'],
  brands: [CREATE_BRAND, UPDATE_BRAND, 'createBrand', 'updateBrand'],
  products: [CREATE_PRODUCT, UPDATE_PRODUCT, 'createProductTemplate', 'updateProductTemplate'],
} satisfies Record<Section, string[]>;

export async function saveEntry(section: Section, values: Record<string, unknown>, id?: number) {
  const [create, update, createName, updateName] = mutations[section];
  const allowed: Record<Section, string[]> = {
    partners: ['companyName', 'email', 'niches'],
    drivers: ['firstname', 'lastname', 'email'],
    niches: ['name', 'name_ar', 'image'],
    categories: ['name', 'name_ar', 'image', 'niche_id'],
    'product-types': ['name', 'name_ar', 'category_id'],
    brands: ['name', 'name_ar', 'image', 'niche_id'],
    products: ['name', 'description', 'brand_id', 'category_id', 'product_type_id', 'images'],
  };
  const createOnly = section === 'brands' ? [] : ['niche_id', 'category_id', 'brand_id', 'product_type_id', 'images'];
  const input = Object.fromEntries(allowed[section]
    .filter(key => !(id && createOnly.includes(key)) && values[key] !== undefined)
    .map(key => [key, values[key]]));
  if (id) input.id = id;
  return adminData.mutate(id ? updateName : createName, id ? update : create, input);
}



