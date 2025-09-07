import { gql } from "graphql-request"

export const GET_ALL_CATEGORIES = gql`
  query getAllCategories {
    getAllCategories {
      id
      name
      name_ar
      productTypes{
        totalProductTypes
      }
    }
  }
`;

export const GET_ALL_BRANDS = gql`
  query getAllBrands {
    getAllBrands {
      id
      name
    }
  }
`;

export const FIND_PRODUCT_TYPE_BY_CATEGORY = gql`
  query findProductTypeByCategory($id: Int!) {
    findProductTypeByCategory(id: $id) {
      id
      name
      name_ar
      products{
        totalProducts
      }
    }
  }
`;

export const FIND_PRODUCT_BY_PRODUCT_TYPE = gql`
  query findProductsByProductType($id: Int!,$search:String,$page:Int!,$limit:Int!,$isFull:Boolean) {
    findProductsByProductType(id: $id,search: $search,page: $page,limit: $limit,isFull: $isFull) {
      products{
        id
        name
        image
        product_type_id
        available
        brand_id
        price
      }
      totalProducts
    }
  }
`;
