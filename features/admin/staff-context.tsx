import React from 'react';
import { View } from 'react-native';
import { staffApi, type StaffAccess } from './staff-api';
import { Action, State } from './ui';
import { useAuth } from '@/hooks/use-auth';

const Context = React.createContext<StaffAccess | null>(null);
export function StaffProvider({ children }: { children: React.ReactNode }) {
  const [access, setAccess] = React.useState<StaffAccess | null>(null);
  const [error, setError] = React.useState('');
  const [revision, setRevision] = React.useState(0);
  const { logout } = useAuth();
  React.useEffect(() => {
    let live = true;
    setError('');
    void staffApi.access().then(value => { if (live) setAccess(value); })
      .catch(() => { if (live) setError('Access could not be verified. Check your connection or sign in again.'); });
    return () => { live = false; };
  }, [revision]);
  if (!access) return <View style={{ flex: 1, justifyContent: 'center' }}>
    <State loading={!error} error={error} retry={() => setRevision(v => v + 1)} />
    {error ? <Action label="Sign out" onPress={() => void logout()} /> : null}
  </View>;
  return <Context.Provider value={access}>{children}</Context.Provider>;
}
export function useStaff() {
  const access = React.useContext(Context);
  const can = React.useCallback((permission: string) => Boolean(access && (access.owner || access.permissions.includes(permission))), [access]);
  if (!access) throw new Error('Staff access is unavailable');
  return { ...access, can };
}
