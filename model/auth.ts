import { LOGOUT, SIGN_IN, UPDATE_PROFILE } from '@/api/mutations/auth';
import { GlobalService } from './global';

class AuthService extends GlobalService {


    //UPDATE profile
    async updateProfile(profile: Partial<Profile>): Promise<AuthPayload> {
        const mutation = UPDATE_PROFILE;
        const data = await this.executeGraphQL<{ updatePartnerProfile: AuthPayload }>(
            mutation,
            profile
        );
        return data.updatePartnerProfile;
    }

    // SignIn
    async signIn({ email, password }: LoginPayload): Promise<AuthPayload> {
        const mutation = SIGN_IN;
        const data = await this.executeGraphQL<{ signIn: AuthPayload }>(
            mutation,
            { email, password }
        );
        return data.signIn;
    }


    async logout(): Promise<boolean> {
        const mutation = LOGOUT;

        const data = await this.executeGraphQL<{ logout: boolean }>(mutation);
        return data.logout;
    }

    // async refreshToken(token: string): Promise<AuthPayload> {
    //     const mutation = REFRESH_TOKEN;
    //     const data = await this.executeGraphQL<{ refreshToken: AuthPayload }>(
    //         mutation,
    //         { data: token }
    //     );
    //     return data.refreshToken;
    // }
}

export const authService = new AuthService();