import { darkTheme, lightTheme } from '@/constants/theme';
import * as eva from '@eva-design/eva';
import { ApplicationProvider, IconRegistry } from '@ui-kitten/components';
import { EvaIconsPack } from '@ui-kitten/eva-icons';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Toaster } from 'sonner-native';
// import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Root() {
  // Set up the auth context and render our layout inside of it.
  const colorSchema = useColorScheme();
  useEffect(() => {
    // AsyncStorage.removeItem("auth-user");

  }, [])
  return (
    <GestureHandlerRootView>
      <IconRegistry icons={EvaIconsPack} />
      <ApplicationProvider {...eva} theme={colorSchema == "dark" ? { ...eva.dark, ...darkTheme } : { ...eva.light, ...lightTheme }}>
        <StatusBar style={colorSchema ? "dark" : "light"} />
        <Slot />
        <Toaster />
      </ApplicationProvider>
    </GestureHandlerRootView>
  );
}
