import { useThemeMode } from "@/extra/theme-provider";
import React from "react";
import { StyleSheet } from "react-native";
import { Drawer, Switch, useTheme } from "react-native-paper";

export const ThemeToggle = () => {
    const { mode, setMode } = useThemeMode();
    const { colors } = useTheme();

    const isDark = mode === "dark";

    const toggleTheme = () => {
        setMode(isDark ? "light" : "dark");
    };

    return (
        <Drawer.Item
            style={styles.item}
            icon={isDark ? "weather-night" : "white-balance-sunny"} // 🌙 vs ☀️
            label={isDark ? "Dark Mode" : "Light Mode"}
            right={() => <Switch
                value={isDark}
                onValueChange={toggleTheme}
                color={colors.primary}
            />}
        />
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    item: {
        paddingVertical: 4,
    },
});
