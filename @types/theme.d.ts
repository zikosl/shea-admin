import 'react-native-paper';

declare module 'react-native-paper' {
    // Extend the Colors interface
    interface ThemeColors {
        defaultColor: string;
    }

    // Also extend the Theme type so it includes your colors
    interface Theme {
        colors: ThemeColors;
    }
}
