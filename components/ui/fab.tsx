import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { FAB as PaperFAB, useTheme } from 'react-native-paper';

type FABProps = {
    onPress: () => void;
    style?: ViewStyle;
    iconName?: keyof typeof Ionicons.glyphMap;
};

const FAB: React.FC<FABProps> = ({ onPress, style, iconName = 'add' }) => {
    const theme = useTheme()
    return (
        <PaperFAB
            style={[styles.fab, style, { backgroundColor: theme.colors.background }]}
            color={theme.colors.onPrimaryContainer}
            icon={({ size, color }) => (
                <Ionicons name={iconName} size={size} color={color} />
            )}
            onPress={onPress}
            mode="elevated" // gives it shadow on Android
        />
    );
};

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
    },
});

export default FAB;
