import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { typography } from './design';

const appFonts = (fonts: typeof MD3LightTheme.fonts) => ({
  ...fonts,
  headlineMedium: { ...fonts.headlineMedium, ...typography.title },
  titleLarge: { ...fonts.titleLarge, ...typography.section },
  titleMedium: { ...fonts.titleMedium, ...typography.label },
  bodyLarge: { ...fonts.bodyLarge, ...typography.body },
  bodyMedium: { ...fonts.bodyMedium, ...typography.body },
  bodySmall: { ...fonts.bodySmall, ...typography.caption },
  labelLarge: { ...fonts.labelLarge, ...typography.button },
  labelMedium: { ...fonts.labelMedium, ...typography.button },
  labelSmall: { ...fonts.labelSmall, ...typography.tab },
});

export const LightTheme = {
  ...MD3LightTheme,
  fonts: appFonts(MD3LightTheme.fonts),
  colors: {
    ...MD3LightTheme.colors,
    primary: '#1855A5', onPrimary: '#FFFFFF',
    primaryContainer: '#DCE9FF', onPrimaryContainer: '#123E78',
    background: '#F5F7FA', surface: '#FFFFFF',
    onSurface: '#192332', onSurfaceVariant: '#526174', outlineVariant: '#DCE2EA',
  },
};
export const DarkTheme = {
  ...MD3DarkTheme,
  fonts: appFonts(MD3DarkTheme.fonts),
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#A8C8FF', onPrimary: '#003064',
    primaryContainer: '#203F6A', onPrimaryContainer: '#DCE9FF',
    background: '#111720', surface: '#1C2531',
    onSurface: '#ECF1F8', onSurfaceVariant: '#B5C1D2', outlineVariant: '#354151',
  },
};
