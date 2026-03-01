// hooks/use-auth.ts

import { nicheController } from "@/controller/niche";
import { useSelector } from '@legendapp/state/react';

export const useNiche = () => {
    const state = useSelector(() => ({
        niches: nicheController.observableState.niches.get(),
        currentNiche: nicheController.observableState.currentNiche.get(),
        loading: nicheController.observableState.loading.get(),
        error: nicheController.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        // Authentication Operations
        createNiche: nicheController.post.bind(nicheController),
        setCurrentNiche: nicheController.setCurrentNiche.bind(nicheController),
        getNiche: nicheController.get.bind(nicheController),
        deleteNiche: nicheController.delete.bind(nicheController),
        listNiches: nicheController.list.bind(nicheController),
        updateNiche: nicheController.put.bind(nicheController),
    };
};

export type useNicheReturn = ReturnType<typeof useNiche>;