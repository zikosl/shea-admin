// hooks/use-auth.ts

import { authStore } from "@/controller/auth";
import { AuthStatus } from "@/enum";
import { useSelector } from '@legendapp/state/react';

export const useAuth = () => {
    const state = useSelector(() => ({
        user: authStore.observableState.user.get(),
        isAuthenticated: authStore.observableState.isAuthenticated.get(),
        status: authStore.observableState.status.get(),
        error: authStore.observableState.error.get(),
    }));
    return {
        // Core Auth State
        ...state,

        profile: authStore.getProfile(),
        // Authentication Operations
        signIn: authStore.signIn.bind(authStore),
        logout: authStore.logout.bind(authStore),

        // Status Checks
        isLoading: state.status === AuthStatus.LOADING,
        isAuthenticated: state.isAuthenticated,
        hasError: state.status === AuthStatus.ERROR,
    };
};

export type UseAuthReturn = ReturnType<typeof useAuth>;