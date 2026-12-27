import { gql } from "graphql-request"

const CREATE_BRAND = gql`
  mutation createBrand($name: String!,$image: String!, $niche_id: Int, $name_ar: String) {
    createBrand(name: $name,image:$image,niche_id:$niche_id,name_ar:$name_ar) {
      id
      name
      image
    }
  }
`;

// Mutation to update an existing 
const UPDATE_BRAND = gql`
  mutation updateBrand($id: Int!,$name: String,$image: String, $niche_id: Int, $name_ar: String) {
    updateBrand(id: $id, name: $name,image:$image,niche_id:$niche_id,name_ar:$name_ar){
      id
      name
      image
    }
  }
`;

// Mutation to delete a 
const DELETE_BRAND = gql`
  mutation deleteBrand($id: Int!) {
    deleteBrand(id: $id) {
      id
    }
  }
`;

export {
  CREATE_BRAND,
  UPDATE_BRAND,
  DELETE_BRAND
}
