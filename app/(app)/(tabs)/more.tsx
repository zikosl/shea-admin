import React from 'react';
import { Alert, Pressable, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { useAuth } from '@/hooks/use-auth';
import { useThemeMode } from '@/extra/theme-provider';
import { AppText, openSection, Page, PageScroll, Tile } from '@/features/admin/ui';
import { radius, spacing } from '@/constants/design';
import { useStaff } from '@/features/admin/staff-context';

export default function More() {
  const { colors } = useTheme();
  const { logout } = useAuth();
  const { mode, setMode } = useThemeMode();
  const { can } = useStaff();
  return <Page hasTabs title="More" subtitle="Catalog and configuration">
    <PageScroll>
      {can('catalog.read') && <>
      <Tile title="Niches" detail="Organize categories and product types" icon="layers-outline" onPress={() => openSection('niches')} />
      <Tile title="Categories" detail="Manage categories by niche" icon="folder-outline" onPress={() => openSection('categories')} />
      <Tile title="Product types" icon="options-outline" onPress={() => openSection('product-types')} />
      <Tile title="Brands" icon="pricetag-outline" onPress={() => openSection('brands')} />
      <Tile title="Products" detail="Manage catalog templates" icon="cube-outline" onPress={() => openSection('products')} />
      </>}
      {can('delivery.read') && <Tile title="Delivery" detail="Providers, status mappings and Shea accounts" icon="navigate-outline" onPress={() => openSection('delivery')} />}
      {can('access.manage') && <Tile title="Team access" detail="Manage staff, roles and permissions" icon="shield-checkmark-outline" onPress={() => openSection('access')} />}
      {can('audit.read') && <Tile title="Activity log" detail="Review administrative activity" icon="time-outline" onPress={() => openSection('audit')} />}
      <AppText roleStyle="section" accessibilityRole="header" style={{ marginTop: spacing.sm }}>Appearance</AppText>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {(['system', 'light', 'dark'] as const).map(value => <Pressable key={value} accessibilityRole="button"
          accessibilityState={{ selected: mode === value }} onPress={() => setMode(value)}
          style={{ flex: 1, alignItems: 'center', padding: spacing.md, borderRadius: radius.control, backgroundColor: mode === value ? colors.primaryContainer : colors.surface }}>
          <AppText roleStyle="button" style={{ color: mode === value ? colors.onPrimaryContainer : colors.onSurface }}>{value[0].toUpperCase() + value.slice(1)}</AppText>
        </Pressable>)}
      </View>
      <Tile title="Sign out" icon="log-out-outline" onPress={() => Alert.alert('Sign out?', 'Your local session will end.', [
        { text: 'Cancel', style: 'cancel' }, { text: 'Sign out', style: 'destructive', onPress: () => void logout() },
      ])} />
    </PageScroll>
  </Page>;
}
