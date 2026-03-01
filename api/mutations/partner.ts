import { gql } from "graphql-request";

const CREATE_PARTNER = gql`
  mutation createPartner($companyName: String!, $email: String!,$niches: [Int!]) {
    createPartner(companyName: $companyName, email: $email,niches:$niches) {
      id
      companyName
      user {
        id
        email
      }
    }
  }
`;

// Mutation to update an existing partner
const UPDATE_PARTNER = gql`
  mutation updatePartner($id: Int!, $companyName: String, $email: String,$niches: [Int!]) {
    updatePartner(id: $id, companyName: $companyName, email: $email,niches:$niches) {
      id
      companyName
      user {
        id
        email
      }
    }
  }
`;

// Mutation to delete a partner
const DELETE_PARTNER = gql`
  mutation deletePartner($id: Int!) {
    deletePartner(id: $id) {
      id
    }
  }
`;

export {
  CREATE_PARTNER, DELETE_PARTNER, UPDATE_PARTNER
};

