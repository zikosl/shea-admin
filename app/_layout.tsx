import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useTheme } from 'react-native-paper';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Toaster } from 'sonner-native';
import { ThemeProvider } from '@/extra/theme-provider';

function AppContent() {
  const theme = useTheme();
  return <GestureHandlerRootView style={{ flex: 1 }}>
    <StatusBar style={theme.dark ? 'light' : 'dark'} />
    <Slot />
    <Toaster />
  </GestureHandlerRootView>;
}
export default function Root() {
  return <ThemeProvider><AppContent /></ThemeProvider>;
}
