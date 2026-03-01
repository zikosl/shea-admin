import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Toaster } from 'sonner-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeProvider } from '@/extra/theme-provider';

export default function Root() {
  // Set up the auth context and render our layout inside of it.
  const colorSchema = useColorScheme();
  useEffect(() => {
    // AsyncStorage.removeItem("auth-user");

  }, [])
  return (
    <ThemeProvider>
      <GestureHandlerRootView>
        <StatusBar style={colorSchema ? "dark" : "light"} />
        <Slot />
        <Toaster />
      </GestureHandlerRootView>
    </ThemeProvider>
  );
}
