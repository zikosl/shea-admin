import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

const primaryColor = "#004aad";

export const LightTheme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: primaryColor,
        primaryContainer: "#FFFFFF",
        onPrimaryContainer: primaryColor,
        onPrimary: "#FFFFFF", // text/icons on primary
        secondary: "#FFB300", // accent (warm contrast)
        background: "#FFFFFF",
        surface: "#F8F9FA",
        onSurface: "#1A1A1A",
        surfaceVariant: "#E1E8F0",
        outline: "#A1A1A1",
        defaultColor: "#FFFFFF"
    },
};

export const DarkTheme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: primaryColor,
        primaryContainer: "#121212",
        onPrimaryContainer: primaryColor,
        onPrimary: "#FFFFFF",
        secondary: "#FFD54F",
        background: "#121212",
        surface: "#1E1E1E",
        onSurface: "#EAEAEA",
        surfaceVariant: "#2C2C2C",
        outline: "#666666",
        defaultColor: "#FFFFFF"
    },
};
