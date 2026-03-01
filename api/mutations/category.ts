import { gql } from "graphql-request";

export const CREATE_CATEGORY = gql`
  mutation createCategory($name: String!,$name_ar: String!,$image:String,$niche_id:Int!) {
    createCategory(name: $name,name_ar:$name_ar,image:$image,niche_id:$niche_id) {
      id
      name
      name_ar
      image
      productTypes{
        totalProductTypes
      }
    }
  }
`;

// Mutation to update an existing 
export const UPDATE_CATEGORY = gql`
  mutation updateCategory($id: Int!,$name: String,$name_ar: String,$image:String) {
    updateCategory(id: $id, name: $name,name_ar:$name_ar,image:$image){
      id
      name
      name_ar
      image
    }
  }
`;

// Mutation to delete a 
export const DELETE_CATEGORY = gql`
  mutation deleteCategory($id: Int!) {
    deleteCategory(id: $id) {
      id
    }
  }
`;