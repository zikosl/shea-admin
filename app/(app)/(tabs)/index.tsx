import { Redirect } from 'expo-router';
import { Dashboard } from '@/features/admin/operations';
import { useStaff } from '@/features/admin/staff-context';

export default function Index() {
  const { can } = useStaff();
  if (can('dashboard.read')) return <Dashboard />;
  const destination = can('orders.read') ? '/(app)/(tabs)/orders' : can('partners.read') ? '/(app)/(tabs)/partners'
    : can('drivers.read') ? '/(app)/(tabs)/drivers' : '/(app)/(tabs)/more';
  return <Redirect href={destination} />;
}
