// hooks/use-auth.ts

import { attributeController } from "@/controller/attribute";
import { useSelector } from '@legendapp/state/react';

export const useAttribute = () => {
    const state = useSelector(() => ({
        attributes: attributeController.observableState.attributes.get(),
        currentAttribute: attributeController.observableState.currentAttribute.get(),
        loading: attributeController.observableState.loading.get(),
        error: attributeController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createAttribute: attributeController.post.bind(attributeController),
        setCurrentAttribute: attributeController.setCurrentAttribute.bind(attributeController),
        getAttribute: attributeController.get.bind(attributeController),
        getAttributeById: attributeController.getbyId.bind(attributeController),
        deleteAttribute: attributeController.delete.bind(attributeController),
        listAttributes: attributeController.list.bind(attributeController),
    };
};

export type useAttributeReturn = ReturnType<typeof useAttribute>;