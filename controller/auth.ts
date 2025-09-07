// stores/auth-store.ts
import { AuthStatus } from '@/enum';
import { authService } from '@/model/auth';
import { observable } from '@legendapp/state';
import { observablePersistAsyncStorage } from '@legendapp/state/persist-plugins/async-storage';
import { configureSynced, syncObservable } from '@legendapp/state/sync';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// Custom secure storage plugin for LegendState
const secureStoragePlugin = {
    getItem: async (name: string) => {
        const value = await SecureStore.getItemAsync(name);
        return value ? JSON.parse(value) : null;
    },
    setItem: async (name: string, value: any) => {
        await SecureStore.setItemAsync(name, JSON.stringify(value));
    },
    removeItem: async (name: string) => {
        await SecureStore.deleteItemAsync(name);
    }
};

type AuthState = {
    user: null | AuthPayload;
    isAuthenticated: boolean;
    status: AuthStatus;
    error: string | null;
};

class AuthStore {
    private state$ = observable<AuthState>({
        user: null,
        isAuthenticated: false,
        status: AuthStatus.IDLE,
        error: null,
    });

    constructor() {
        this.initializeAuthPersistence();
    }

    private async initializeAuthPersistence() {
        try {
            this.setStatus(AuthStatus.LOADING);
            // Configure secure persistence
            // AsyncStorage.clear()
            const persistOptions = configureSynced({
                persist: {
                    plugin: observablePersistAsyncStorage({
                        AsyncStorage,
                    }),
                },
            });

            // const persistOptions = configureSynced({
            //     persist: {
            //         plugin: secureStoragePlugin,
            //     },
            // });

            this.setStatus(AuthStatus.IDLE);

            // Sync authentication state
            syncObservable(this.state$.user,
                persistOptions({
                    persist: {
                        name: 'auth-user',
                    },
                })
            ).onChange((v) => {
                this.state$.isAuthenticated.set(!!this.state$.user.get()?.accessToken);
                this.setStatus(AuthStatus.IDLE);
            })

        } catch (error) {
            this.handleError(error, 'Failed to initialize auth persistence');
        }
    }




    async signIn(email: string, password: string) {
        try {

            this.setStatus(AuthStatus.LOADING);
            this.clearError();

            const client = await authService.signIn({ email, password });

            this.state$.user.set(client);
            this.state$.isAuthenticated.set(true);
            this.updateUser(client);

        } catch (error) {
            this.handleError(error, 'OTP verification failed');
        }
    }

    async updateProfile(profile: Partial<Profile>) {
        try {

            this.setStatus(AuthStatus.REFRESHING);
            this.clearError();

            const client = await authService.updateProfile(profile);

            // this.state$.user.set(client);

            this.updateUser(client);

        } catch (error) {
            this.handleError(error, 'Profile Creation Faild');
        }
    }

    // State Management

    updateUser(newData: Partial<AuthPayload>) {
        const currentUser = this.state$.user.get() || {} as AuthPayload;

        // Create updated user object
        const updatedUser = {
            ...currentUser,
            ...newData,
            user: {
                ...currentUser.user,
                ...newData.user,
                partner: {
                    ...currentUser.user?.partner,
                    ...newData.user?.partner
                }
            }
        };

        this.state$.user.set(updatedUser);
        this.state$.isAuthenticated.set(!!updatedUser.accessToken);
        this.setStatus(AuthStatus.IDLE);
    }

    clearUser() {
        this.state$.user.set(null);
        this.state$.isAuthenticated.set(false);
        this.setStatus(AuthStatus.IDLE);
    }

    setStatus(status: AuthStatus) {
        this.state$.status.set(status);
    }



    private handleError(error: unknown, fallbackMessage: string) {
        const message = error instanceof Error ? error.message : fallbackMessage;
        this.state$.error.set(message);
        this.setStatus(AuthStatus.ERROR);
        throw new Error(message);
    }

    private clearError() {
        this.state$.error.set(null);
    }


    getProfile(): Profile | null {
        let user = this.state$.user.get();
        return user && user.user ? {
            companyName: user.user.partner.companyName,
            avatar: user.user.partner.avatar,
            online: user.user.partner.online,
            email: user.user.email,
            id: user.user.partner.id,
            userId: user.user.id,
            latitude: user.user.partner.latitude,
            longitude: user.user.partner.longitude,
            address: user.user.partner.address,
        } : null
    }

    // Observable State Access
    get observableState() {
        return {
            user: this.state$.user,
            isAuthenticated: this.state$.isAuthenticated,
            status: this.state$.status,
            error: this.state$.error,
        };
    }

    // async refreshTokens() {
    //     const token = this.state$.user.refreshToken.get()
    //     if (token)
    //         try {
    //             this.setStatus(AuthStatus.REFRESHING);
    //             const user = await authService.refreshToken(token);
    //             this.updateUser(user);
    //             return user;
    //         } catch (error) {
    //             this.handleError(error, 'Token refresh failed');
    //             throw error;
    //         }
    // }

    getAccessToken(): string | undefined {
        return this.state$.user.accessToken.get();
    }

    getRefreshToken(): string | undefined {
        return this.state$.user.refreshToken.get();
    }

    async logout() {
        try {
            this.setStatus(AuthStatus.LOADING);
            await authService.logout();
            this.state$.user.set(null);
            this.state$.isAuthenticated.set(false);
            this.setStatus(AuthStatus.IDLE);
        } catch (error) {
            this.handleError(error, 'Logout failed');
        }
    }
}

export const authStore = new AuthStore();