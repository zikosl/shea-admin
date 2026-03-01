import { REFRESH_TOKEN } from '@/api/mutations/auth';
import { client } from '@/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GraphQLClient } from 'graphql-request';

export class GlobalService {
    protected graphqlClient: GraphQLClient; // Your GraphQL client instance

    constructor() {
        this.graphqlClient = client;
    }


    protected async logout(): Promise<boolean> {
        await AsyncStorage.removeItem("auth-user")
        return true
    }

    // Generic GraphQL Executor
    protected async executeGraphQL<T>(query: string, variables?: object): Promise<T> {
        try {
            let user = await AsyncStorage.getItem("auth-user");
            let auth = {}
            if (user) {
                let result: AuthPayload = JSON.parse(user);
                auth = {
                    authorization: `Bearer ${result.accessToken}`,
                }
            }
            const response = await this.graphqlClient.request(query, variables, auth);
            return response as T;
        } catch (error: any) {
            console.log(error)
            if (error.response.status == 401) {
                this.logout();
            }
            switch (error.response.status) {
                case 404: error.message = "Please dont forget to fill all required fields"
                case 400: error.message = "Please dont forget to fill all required fields"
            }
            this.handleGraphQLError(error);
        }
    }

    // Enhanced Error Handling
    protected handleGraphQLError(error: any): never {
        const errorMessage = error.response?.errors?.[0]?.message
            || error.message
            || 'Unknown GraphQL error';

        throw new Error(errorMessage);
    }

    private async refreshToken(token: string): Promise<AuthPayload> {
        const mutation = REFRESH_TOKEN;
        const data = await this.graphqlClient.request<{ refreshToken: AuthPayload }>(
            mutation,
            { data: token }
        );
        return data.refreshToken;
    }
}