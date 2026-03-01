// hooks/use-auth.ts

import { variantController } from "@/controller/variant";
import { useSelector } from '@legendapp/state/react';

export const useVariant = () => {
    const state = useSelector(() => ({
        variants: variantController.observableState.variants.get(),
        currentVariant: variantController.observableState.currentVariant.get(),
        loading: variantController.observableState.loading.get(),
        hasMore: variantController.observableState.hasMore.get(),
        error: variantController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createVariant: variantController.post.bind(variantController),
        getVariant: variantController.get.bind(variantController),
        listVariants: variantController.list.bind(variantController),
        updateVariant: variantController.put.bind(variantController),
    };
};

export type useVariantReturn = ReturnType<typeof useVariant>;