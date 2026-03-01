// hooks/use-auth.ts

import { categoryController } from "@/controller/category";
import { useSelector } from '@legendapp/state/react';

export const useCategory = () => {
    const state = useSelector(() => ({
        categories: categoryController.observableState.categories.get(),
        currentCategory: categoryController.observableState.currentCategory.get(),
        loading: categoryController.observableState.loading.get(),
        error: categoryController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createCategory: categoryController.post.bind(categoryController),
        setCurrentCategory: categoryController.setCurrentCategory.bind(categoryController),
        getCategory: categoryController.get.bind(categoryController),
        deleteCategory: categoryController.delete.bind(categoryController),
        listCategories: categoryController.list.bind(categoryController),
        updateCategory: categoryController.put.bind(categoryController),
    };
};

export type useCategoryReturn = ReturnType<typeof useCategory>;