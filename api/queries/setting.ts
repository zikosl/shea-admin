import { gql } from "graphql-request";

export const FIND_MANY_SCHEDULE = gql`
  query findManySchedule {
    findManySchedule {
      id
      time
    }
  }
`;


export const FIND_MANY_PRICING = gql`
  query findManyPricing {
    findManyPricing {
      id
      name
      price
    }
  }
`;