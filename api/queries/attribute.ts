import { gql } from "graphql-request";

export const FIND_ONE_ATTRIBUTE = gql`
  query findOneAttribute($id: Int!) {
    findOneAttribute(id: $id) {
      id
      name
      name_ar
    }
  }
`;

export const FIND_MANY_ATTRIBUTES = gql`
  query findManyAttributes($isFull: Boolean, $limit: Int!, $page: Int!, $search: String) {
    findManyAttributes(isFull: $isFull, limit:  $limit, page:  $page, search: $search) {
        attributes{
          id
          name
          name_ar
        }
        totalAttributes
    }
  }
`;
