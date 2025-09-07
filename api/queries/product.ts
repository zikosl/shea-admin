import { gql } from "graphql-request"

export const FIND_ONE_PRODUCT = gql`
  query findOneProduct($id: Int!) {
    findOneProduct(id: $id) {
      id
      name
      image
      price
      available
      product_type_id
      brand_id
    }
  }
`;

export const FIND_MANY_PRODUCTS = gql`
  query findManyProducts($search: String, $page: Int!, $limit: Int!, $isFull: Boolean) {
    findManyProducts(search: $search, page: $page, limit: $limit, isFull: $isFull) {
      products {
        id
        name
        image
        price
        available
        product_type_id
        brand_id
      }
      totalProducts
    }
  }
`;
