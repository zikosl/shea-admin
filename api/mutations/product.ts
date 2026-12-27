import { gql } from "graphql-request";

const CREATE_PRODUCT = gql`
  mutation createProductTemplate($brand_id: Int!, $category_id: Int!, $description: String, $images: ImagesList, $name: String!, $product_type_id: Int) {
    createProductTemplate(category_id: $category_id, brand_id: $brand_id,description:$description,images:$images,name:$name,product_type_id:$product_type_id) {
      id
      name
      description
      images{
        id
        url
      }
      product_type_id
      brand_id
    }
  }
`;

// Mutation to update an existing 
const UPDATE_PRODUCT = gql`
  mutation updateProductTemplate($description: String, $id: Int!, $name: String) {
    updateProductTemplate(id: $id,description:$description,name: $name){
      id
      name
      description
    }
  }
`;

// Mutation to update images of an existing

const UPDATE_PRODUCT_IMAGES = gql`
  mutation updateProductTemplateImages($id: Int!, $images: ImagesList) {
    updateProductTemplateImages(id: $id,images:$images){
      id
      url
    }
  }
`;

// Mutation to delete a 
const DELETE_PRODUCT = gql`
  mutation deleteProductTemplate($id: Int!) {
    deleteProductTemplate(id: $id) {
      id
    }
  }
`;

export {
  CREATE_PRODUCT, DELETE_PRODUCT, UPDATE_PRODUCT,
  UPDATE_PRODUCT_IMAGES
};


