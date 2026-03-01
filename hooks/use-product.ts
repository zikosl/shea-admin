// hooks/use-auth.ts

import { productController } from "@/controller/product";
import { useSelector } from '@legendapp/state/react';

export const useProduct = () => {
    const state = useSelector(() => ({
        products: productController.observableState.products.get(),
        currentProduct: productController.observableState.currentProduct.get(),
        loading: productController.observableState.loading.get(),
        hasMore: productController.observableState.hasMore.get(),
        error: productController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        getProduct: productController.get.bind(productController),
        createProduct: productController.post.bind(productController),
        listProducts: productController.list.bind(productController),
        listProductsById: productController.listById.bind(productController),
        updateProduct: productController.put.bind(productController),
        updateProductImages: productController.putImages.bind(productController),
    };
};

export type useProductReturn = ReturnType<typeof useProduct>;