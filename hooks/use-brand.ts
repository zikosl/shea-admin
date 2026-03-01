// hooks/use-auth.ts

import { brandController } from "@/controller/brand";
import { useSelector } from '@legendapp/state/react';

export const useBrand = () => {
    const state = useSelector(() => ({
        brands: brandController.observableState.brands.get(),
        currentBrand: brandController.observableState.currentBrand.get(),
        loading: brandController.observableState.loading.get(),
        error: brandController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createBrand: brandController.post.bind(brandController),
        setCurrentBrand: brandController.setCurrentBrand.bind(brandController),
        getBrand: brandController.get.bind(brandController),
        deleteBrand: brandController.delete.bind(brandController),
        listBrands: brandController.list.bind(brandController),
        updateBrand: brandController.put.bind(brandController),
    };
};

export type useBrandReturn = ReturnType<typeof useBrand>;