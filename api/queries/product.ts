import { gql } from "graphql-request";

export const FIND_ONE_PRODUCT = gql`
  query findOneProductTemplate($id: Int!) {
    findOneProductTemplate(id: $id) {
      id
      name
      description
      images{
        id
        url
      }
      variants {
        name
        image
      }
      product_type_id
      brand_id
    }
  }
`;

export const FIND_MANY_PRODUCTS = gql`
  query findManyProductTemplates($brand_id: Int, $isFull: Boolean, $limit: Int!, $page: Int!, $product_type_id: Int, $search: String) {
    findManyProductTemplates(brand_id: $brand_id, isFull: $isFull, limit:  $limit, page:  $page, product_type_id: $product_type_id, search: $search) {
      productTemplates {
        id
        name
        description
        images{
          id
          url
        }
        product_type_id
        brand_id
      }
      totalProductTemplates
    }
  }
`;
