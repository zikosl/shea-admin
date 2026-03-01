import { gql } from "graphql-request";

export const FIND_ONE_VARIANT = gql`
  query findOneVariant($id: Int!) {
    findOneVariant(id: $id) {
        id
        images {
          url
        }
        name
        sku
        values{
          value{
            value
          }
        }
    }
  }
`;

export const FIND_MANY_VARIANTS = gql`
  query findManyVariants($productId: Int!, $isFull: Boolean, $limit: Int!, $page: Int!,  $search: String) {
    findManyVariants(productId: $productId, isFull: $isFull, limit:  $limit, page:  $page,  search: $search) {
      variants {
        id
        images {
          url
        }
        name
        sku
        values{
          value{
            value
          }
        }
      }
      totalVariants
    }
  }
`;
