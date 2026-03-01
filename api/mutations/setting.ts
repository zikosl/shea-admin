import { gql } from "graphql-request";

export const CREATE_SCHEDULE = gql`
  mutation createSchedule($time: String!) {
    createSchedule(time: $time) {
      id
      time
    }
  }
`;

export const DELETE_SCHEDULE = gql`
  mutation deleteSchedule($id: Int!) {
    deleteSchedule(id: $id) {
      id
    }
  }
`;

export const CREATE_PRICING = gql`
  mutation upsertPricing($name: PricingName!,$price: Int!) {
    upsertPricing(price: $price,name:$name) {
      id
      name
      price
    }
  }
`;