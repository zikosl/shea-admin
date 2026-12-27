
import { client } from '@/client';
import { readSession, clearSession, validSession, expireSession } from '@/lib/session';
import { GraphQLClient } from 'graphql-request';

export class GlobalService {
    protected graphqlClient: GraphQLClient; // Your GraphQL client instance

    constructor() {
        this.graphqlClient = client;
    }


    protected async logout(): Promise<boolean> {
        await clearSession()
        return true
    }

    // Generic GraphQL Executor
    protected async executeGraphQL<T>(query: string, variables?: object): Promise<T> {
        try {
            const user = await validSession();
            let auth = {}
            if (user) {
                auth = {
                    authorization: `Bearer ${user.accessToken}`,
                }
            }
            const response = await this.graphqlClient.request(query, variables, auth);
            return response as T;
        } catch (error: any) {
            if (error.response?.status == 401) {
                await expireSession();
            }
            switch (error.response?.status) {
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

    protected session() { return readSession(); }
}

