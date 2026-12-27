import { LOGOUT, SIGN_IN } from '@/api/mutations/auth';
import { GlobalService } from './global';

class AuthService extends GlobalService {
  async signIn({ email, password }: LoginPayload): Promise<AuthPayload> {
    const data = await this.executeGraphQL<{ signIn: AuthPayload }>(SIGN_IN, { email, password });
    if (!data.signIn) throw new Error('Sign in failed.');
    return data.signIn;
  }
  async logout(): Promise<boolean> {
    const session = await this.session();
    if (!session) return true;
    const data = await this.executeGraphQL<{ logout: boolean }>(LOGOUT, { tokenId: session.tokenId });
    return data.logout;
  }
}
export const authService = new AuthService();
