import { gql } from "graphql-request";

const CREATE_VARIANT = gql`
  mutation createVariant($data: [ProductVariantInput!]!, $productId: Int!) {
   createVariant(data: $data, productId:$productId) {
      id
    }
  }
`;

// Mutation to update an existing 
const UPDATE_VARIANT = gql`
 mutation updateVariant($data: UpdateVariantInput!, $id: Int!) {
   updateVariant(data: $data, id:$id) {
      images {
        url
      }
      name
      sku
    }
  }
`;





export {
  CREATE_VARIANT, UPDATE_VARIANT
};

