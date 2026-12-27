import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { spacing, typography } from '@/constants/design';
import { useStaff } from '@/features/admin/staff-context';

const icons = {
  index: 'grid-outline',
  orders: 'receipt-outline',
  partners: 'storefront-outline',
  drivers: 'car-outline',
  more: 'ellipsis-horizontal-circle-outline',
} as const;

export default function AdminTabs() {
  const theme = useTheme();
  const { bottom } = useSafeAreaInsets();
  const bottomPadding = Math.max(bottom, spacing.sm);
  const { can } = useStaff();
  const visible = { index: can('dashboard.read'), orders: can('orders.read'), partners: can('partners.read'), drivers: can('drivers.read'), more: true };
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarHideOnKeyboard: true,
    tabBarActiveTintColor: theme.colors.primary,
    tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
    tabBarStyle: { position: 'relative', height: 56 + bottomPadding, paddingTop: 6, paddingBottom: bottomPadding,
      backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outlineVariant, ...Platform.select({ android: { elevation: 0 } }) },
    tabBarLabelStyle: typography.tab,
  }}>
    {(['index', 'orders', 'partners', 'drivers', 'more'] as const).map(name =>
      <Tabs.Screen key={name} name={name} options={{
        href: visible[name] ? undefined : null,
        title: name === 'index' ? 'Dashboard' : name[0].toUpperCase() + name.slice(1),
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[name]} color={String(color)} size={size} />,
      }} />)}
  </Tabs>;
}

