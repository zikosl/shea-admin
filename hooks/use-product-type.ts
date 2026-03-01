// hooks/use-auth.ts

import { productTypeController } from "@/controller/product-type";
import { useSelector } from '@legendapp/state/react';

export const useProductType = () => {
    const state = useSelector(() => ({
        productTypes: productTypeController.observableState.productTypes.get(),
        currentProductType: productTypeController.observableState.currentProductType.get(),
        loading: productTypeController.observableState.loading.get(),
        error: productTypeController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createProductType: productTypeController.post.bind(productTypeController),
        setCurrentProductType: productTypeController.setCurrentProductType.bind(productTypeController),
        getProductType: productTypeController.get.bind(productTypeController),
        deleteProductType: productTypeController.delete.bind(productTypeController),
        listProductTypes: productTypeController.list.bind(productTypeController),
        updateProductType: productTypeController.put.bind(productTypeController),
    };
};

export type useProductTypeReturn = ReturnType<typeof useProductType>;