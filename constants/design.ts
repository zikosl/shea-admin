import { StyleSheet } from 'react-native';

export const spacing = {
  xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32,
} as const;

export const radius = { control: 12, card: 16, icon: 12, pill: 999 } as const;

export const typography = StyleSheet.create({
  title: { fontSize: 26, lineHeight: 34, fontWeight: '700', letterSpacing: -0.5 },
  section: { fontSize: 20, lineHeight: 27, fontWeight: '700' },
  label: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 23, fontWeight: '400' },
  caption: { fontSize: 14, lineHeight: 20, fontWeight: '400' },
  button: { fontSize: 14, lineHeight: 20, fontWeight: '600' },
  tab: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  metric: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
});

// Scrollable content gets breathing room after its final item. The tab bar
// occupies layout space, so only screens without tabs need the system inset.
export const contentBottomSpacing = (systemInset: number, hasTabs = false) =>
  spacing.xl + (hasTabs ? 0 : systemInset);
