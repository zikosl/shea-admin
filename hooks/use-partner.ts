// hooks/use-auth.ts

import { partnerController } from "@/controller/partner";
import { useSelector } from '@legendapp/state/react';

export const usePartner = () => {
    const state = useSelector(() => ({
        partners: partnerController.observableState.partners.get(),
        currentPartner: partnerController.observableState.currentPartner.get(),
        loading: partnerController.observableState.loading.get(),
        error: partnerController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createPartner: partnerController.post.bind(partnerController),
        updatePartner: partnerController.put.bind(partnerController),
        setCurrentPartner: partnerController.setCurrentPartner.bind(partnerController),
        getPartner: partnerController.get.bind(partnerController),
        deletePartner: partnerController.delete.bind(partnerController),
        listPartners: partnerController.list.bind(partnerController),
    };
};

export type usePartnerReturn = ReturnType<typeof usePartner>;