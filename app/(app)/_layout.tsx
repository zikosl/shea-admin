import { Redirect, Stack } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '@/hooks/use-auth';
import { StaffProvider } from '@/features/admin/staff-context';

export default function AppLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  if (!isAuthenticated) return <Redirect href="/sign-in" />;
  return <StaffProvider><Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} /></StaffProvider>;
}
