import { gql } from "graphql-request"

const CREATE_PRODUCT = gql`
  mutation createProduct($name: String!,$price: Float!,$image: String!,$product_type_id:Int!,$brand_id:Int!) {
    createProduct(name: $name,image:$image,price:$price,product_type_id:$product_type_id,brand_id:$brand_id) {
      id
      name
      image
      price
      available
      product_type_id
      brand_id
    }
  }
`;

// Mutation to update an existing 
const UPDATE_PRODUCT = gql`
  mutation updateProduct($id: Int!,$price:Float,$available:Boolean,$name: String,$image: String,$product_type_id:Int,$brand_id:Int) {
    updateProduct(id: $id,available:$available,price:$price, name: $name,image:$image,product_type_id:$product_type_id,brand_id:$brand_id){
        id
        name
        image
        price
        available
        product_type_id
        brand_id
    }
  }
`;

// Mutation to delete a 
const DELETE_PRODUCT = gql`
  mutation deleteProduct($id: Int!) {
    deleteProduct(id: $id) {
      id
    }
  }
`;

export {
  CREATE_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT
}