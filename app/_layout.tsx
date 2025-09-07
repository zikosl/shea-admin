import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Toaster } from 'sonner-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';
import { PaperProvider } from 'react-native-paper';

export default function Root() {
  // Set up the auth context and render our layout inside of it.
  const colorSchema = useColorScheme();
  useEffect(() => {
    // AsyncStorage.removeItem("auth-user");

  }, [])
  return (
    <GestureHandlerRootView>
      <PaperProvider>
        <StatusBar style={colorSchema ? "dark" : "light"} />
        <Slot />
        <Toaster />
      </PaperProvider>
    </GestureHandlerRootView>
  );
}
