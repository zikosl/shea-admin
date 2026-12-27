import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { client } from '@/client';

const KEY = 'shea-admin-session';
let refreshing: Promise<AuthPayload> | null = null;
const listeners = new Set<() => void>();
export function onSessionExpired(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export async function readSession(): Promise<AuthPayload | null> {
  const saved = await SecureStore.getItemAsync(KEY);
  if (saved) return JSON.parse(saved) as AuthPayload;
  const legacy = await AsyncStorage.getItem('auth-user');
  if (!legacy) return null;
  const session = JSON.parse(legacy) as AuthPayload;
  if (!session.accessToken || !session.user?.admin) {
    await AsyncStorage.removeItem('auth-user');
    return null;
  }
  await writeSession(session);
  await AsyncStorage.removeItem('auth-user');
  return session;
}
export async function writeSession(session: AuthPayload) {
  await SecureStore.setItemAsync(KEY, JSON.stringify(session));
}
export async function clearSession() {
  await Promise.all([SecureStore.deleteItemAsync(KEY), AsyncStorage.removeItem('auth-user')]);
}
export async function expireSession() {
  await clearSession();
  listeners.forEach(listener => listener());
}
export async function validSession(): Promise<AuthPayload | null> {
  const session = await readSession();
  if (!session) return null;
  const expires = new Date(session.accessTokenExpires).getTime();
  if (!Number.isFinite(expires) || expires > Date.now() + 60_000) return session;
  if (!refreshing) {
    refreshing = (async () => {
      const result = await client.request<{ refreshToken: AuthPayload }>(
        `mutation Refresh($data: String!) {
          refreshToken(data: $data) {
            accessToken refreshToken tokenId accessTokenExpires
            user { id email admin { firstname lastname birthday city } }
          }
        }`, { data: session.refreshToken });
      if (!result.refreshToken?.user?.admin) throw new Error('An admin account is required.');
      await writeSession(result.refreshToken);
      return result.refreshToken;
    })().catch(async error => {
      const message = String(error?.response?.errors?.[0]?.message ?? error?.message);
      if (error?.response?.status === 401 || /invalid refresh token|account required/i.test(message)) await expireSession();
      throw error;
    }).finally(() => { refreshing = null; });
  }
  return refreshing;
}
