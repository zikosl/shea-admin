import { gql } from "graphql-request";

export const CREATE_ATTRIBUTE = gql`
  mutation createAttribute($name: String!,$name_ar: String) {
    createAttribute(name: $name,name_ar:$name_ar) {
      id
      name
      name_ar
    }
  }
`;



// Mutation to delete a 
export const DELETE_ATTRIBUTE = gql`
  mutation deleteAttribute($id: Int!) {
    deleteAttribute(id: $id) {
      id
    }
  }
`;