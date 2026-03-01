import { gql } from "graphql-request";

export const FIND_ONE_CATEGORY = gql`
  query findOneCategory($id: Int!) {
    findOneCategory(id: $id) {
      id
      name
      name_ar
      image
    }
  }
`;

export const GET_ALL_CATEGORIES = gql`
  query getAllCategories {
    getAllCategories {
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

export const FIND_MANY_CATEGORIES = gql`
  query findManyCategories($search: String, $page: Int!, $limit: Int!, $isFull: Boolean,$niche_id:Int!) {
    findManyCategories(search: $search, page: $page, limit: $limit, isFull: $isFull,niche_id:$niche_id) {
         categories{
            id
            name
            name_ar
            image
            productTypes{
              totalProductTypes
            }
          }
    }
  }
`;
