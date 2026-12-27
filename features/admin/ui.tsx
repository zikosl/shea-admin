import React from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextProps, type TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgUri } from 'react-native-svg';
import { router } from 'expo-router';
import { contentBottomSpacing, radius, spacing, typography } from '@/constants/design';
import { imageUrl } from './images';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];
type TextRole = keyof typeof typography;
export function AppText({ roleStyle = 'body', tone = 'primary', style, ...props }: TextProps & {
  roleStyle?: TextRole; tone?: 'primary' | 'secondary' | 'accent' | 'error';
}) {
  const { colors } = useTheme();
  const color = { primary: colors.onSurface, secondary: colors.onSurfaceVariant, accent: colors.primary, error: colors.error }[tone];
  return <Text {...props} style={[typography[roleStyle], { color }, style]} />;
}

export function FieldInput({ style, multiline, ...props }: TextInputProps) {
  const { colors } = useTheme();
  return <TextInput {...props} multiline={multiline} placeholderTextColor={colors.onSurfaceVariant}
    style={[styles.input, typography.body, { color: colors.onSurface, backgroundColor: colors.surface, borderColor: colors.outlineVariant },
      multiline && styles.multiline, style]} />;
}

export function useBottomSpacing(hasTabs = false) {
  const { bottom } = useSafeAreaInsets();
  return contentBottomSpacing(bottom, hasTabs);
}

const PageInsetContext = React.createContext(false);
export const openSection = (section: string, params: Record<string, string> = {}) =>
  router.push({ pathname: '/(app)/manage/[section]', params: { section, ...params } } as never);

export function Page({ title, subtitle, back, onBack, action, children, hasTabs = false }: {
  title: string; subtitle?: string; back?: boolean; onBack?: () => void; action?: React.ReactNode; children: React.ReactNode; hasTabs?: boolean;
}) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return <PageInsetContext.Provider value={hasTabs}><View style={{ flex: 1, minHeight: 0, backgroundColor: theme.colors.background, paddingTop: insets.top }}>
    <View style={styles.header}>
      {back && <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack ?? (() => router.canGoBack() ? router.back() : router.replace('/') )} style={styles.back}>
        <Ionicons name="arrow-back" size={22} color={theme.colors.onSurface} />
      </Pressable>}
      <View style={{ flex: 1, gap: spacing.xs }}>
        <AppText roleStyle="title" accessibilityRole="header" style={{ flexShrink: 1 }}>{title}</AppText>
        {subtitle && <AppText roleStyle="caption" tone="secondary">{subtitle}</AppText>}
      </View>
      {action}
    </View>
    {children}
  </View></PageInsetContext.Provider>;
}

export function Action({ label, onPress, icon }: { label: string; onPress: () => void; icon?: IconName }) {
  const { colors } = useTheme();
  return <Pressable accessibilityRole="button" onPress={onPress} style={[styles.action, { backgroundColor: colors.primary }]}>
    {icon && <Ionicons name={icon} size={18} color={colors.onPrimary} />}
    <AppText roleStyle="button" style={{ color: colors.onPrimary }}>{label}</AppText>
  </Pressable>;
}

export function Thumbnail({ value, icon = 'image-outline', size = 44 }: { value?: string | null; icon?: IconName; size?: number }) {
  const { colors } = useTheme();
  const uri = imageUrl(value);
  const [failedUri, setFailedUri] = React.useState('');
  const isSvg = /\.svg(?:[?#]|$)/i.test(uri);
  const handleImageError = React.useCallback(() => setFailedUri(uri), [uri]);
  return <View style={{ width: size, height: size, borderRadius: radius.icon, overflow: 'hidden', alignItems: 'center',
    justifyContent: 'center', backgroundColor: colors.primaryContainer }}>
    {uri && failedUri !== uri
      ? isSvg
        ? <SvgUri key={uri} uri={uri} width={size * 0.8} height={size * 0.8} onError={handleImageError} />
        : <Image source={{ uri }} resizeMode="cover" style={{ width: '100%', height: '100%' }} onError={handleImageError} />
      : <Ionicons name={icon} size={Math.min(24, size * 0.5)} color={colors.onPrimaryContainer} />}
  </View>;
}

export function Tile({ title, detail, icon, image, onPress, trailing }: {
  title: string; detail?: string; icon: IconName; image?: string | null; onPress?: () => void; trailing?: React.ReactNode;
}) {
  const { colors } = useTheme();
  return <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress}
    style={({ pressed }) => [styles.tile, { backgroundColor: pressed ? colors.surfaceVariant : colors.surface, borderColor: colors.outlineVariant }]}>
    <Thumbnail value={image} icon={icon} />
    <View style={{ flex: 1, gap: spacing.xs }}>
      <AppText roleStyle="label">{title}</AppText>
      {detail ? <AppText roleStyle="caption" tone="secondary">{detail}</AppText> : null}
    </View>
    {trailing ?? (onPress && <Ionicons name="chevron-forward" size={19} color={colors.onSurfaceVariant} />)}
  </Pressable>;
}

export function State({ loading, error, empty, retry }: { loading?: boolean; error?: string; empty?: string; retry?: () => void }) {
  const { colors } = useTheme();
  return <View style={{ padding: spacing.xxl, alignItems: 'center', gap: spacing.md }}>
    {loading ? <ActivityIndicator color={colors.primary} /> : <>
      <Ionicons name={error ? 'alert-circle-outline' : 'file-tray-outline'} size={36} color={colors.onSurfaceVariant} />
      <AppText tone="secondary" style={{ textAlign: 'center' }}>{error || empty}</AppText>
      {error && retry && <Action label="Try again" onPress={retry} />}
    </>}
  </View>;
}

export function PageScroll({ children }: { children: React.ReactNode }) {
  const hasTabs = React.useContext(PageInsetContext);
  const bottom = useBottomSpacing(hasTabs);
  return <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.xs, paddingBottom: bottom, gap: spacing.md }}>{children}</ScrollView>;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.lg },
  back: { width: 44, height: 44, borderRadius: radius.control, alignItems: 'center', justifyContent: 'center' },
  input: { minHeight: 48, borderWidth: 1, borderRadius: radius.control, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  action: { minHeight: 44, borderRadius: radius.control, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  tile: { minHeight: 72, borderRadius: radius.card, borderWidth: StyleSheet.hairlineWidth, padding: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
});

