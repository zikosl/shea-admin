import { observable } from '@legendapp/state';
import { AuthStatus } from '@/enum';
import { authService } from '@/model/auth';
import { clearSession, readSession, writeSession, onSessionExpired } from '@/lib/session';

class AuthStore {
  private state = observable({
    user: null as AuthPayload | null,
    isAuthenticated: false,
    status: AuthStatus.LOADING,
    error: null as string | null,
  });

  constructor() {
    onSessionExpired(() => {
      this.state.user.set(null); this.state.isAuthenticated.set(false); this.state.status.set(AuthStatus.IDLE);
    });
    void this.restore();
  }
  private async restore() {
    try {
      const user = await readSession();
      if (user?.accessToken && user.user?.admin) {
        this.state.user.set(user);
        this.state.isAuthenticated.set(true);
      }
    } catch {
      await clearSession().catch(() => undefined);
    } finally { this.state.status.set(AuthStatus.IDLE); }
  }

  async signIn(email: string, password: string) {
    this.state.status.set(AuthStatus.LOADING);
    this.state.error.set(null);
    try {
      const user = await authService.signIn({ email, password });
      if (!user.user?.admin) throw new Error('An admin account is required.');
      await writeSession(user);
      this.state.user.set(user);
      this.state.isAuthenticated.set(true);
      this.state.status.set(AuthStatus.IDLE);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Sign in failed.';
      this.state.error.set(message);
      this.state.status.set(AuthStatus.ERROR);
      throw new Error(message);
    }
  }
  async logout() {
    this.state.status.set(AuthStatus.LOADING);
    try { await authService.logout(); } catch { /* Clear the local session even if it has expired. */ }
    finally {
      await clearSession().catch(() => undefined);
      this.state.user.set(null);
      this.state.isAuthenticated.set(false);
      this.state.error.set(null);
      this.state.status.set(AuthStatus.IDLE);
    }
  }
  getProfile(): (Profile & { avatar: string }) | null {
    const user = this.state.user.get()?.user;
    if (!user?.admin) return null;
    const { firstname, lastname, city, birthday } = user.admin;
    return { id: user.id, email: user.email, firstname, lastname, city, birthday,
      fullname: [firstname, lastname].filter(Boolean).join(' '), avatar: `${firstname?.[0] ?? ''}${lastname?.[0] ?? ''}` } as Profile & { avatar: string };
  }
  get observableState() { return this.state; }
}
export const authStore = new AuthStore();

