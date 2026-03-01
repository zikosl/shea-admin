import { DarkTheme, LightTheme } from "@/constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";
import { Provider as PaperProvider } from "react-native-paper";


type ThemeMode = "light" | "dark" | "system";

interface ThemeContextProps {
    mode: ThemeMode;
    setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextProps>({
    mode: "system",
    setMode: () => { },
});

export const useThemeMode = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const systemScheme = useColorScheme(); // system: "light" | "dark"
    const [mode, setMode] = useState<ThemeMode>("system");

    useEffect(() => {
        AsyncStorage.getItem("themeMode").then((saved) => {
            if (saved === "light" || saved === "dark" || saved === "system") {
                setMode(saved);
            }
        });
    }, []);

    const handleSetMode = (newMode: ThemeMode) => {
        setMode(newMode);
        AsyncStorage.setItem("themeMode", newMode);
    };

    const isDark =
        mode === "dark" || (mode === "system" && systemScheme === "dark");

    const theme = isDark ? DarkTheme : LightTheme;

    return (
        <ThemeContext.Provider value={{ mode, setMode: handleSetMode }}>
            <PaperProvider theme={theme}>{children}</PaperProvider>
        </ThemeContext.Provider>
    );
};
