import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Badge, FAB as PaperFAB, useTheme } from 'react-native-paper';

type FABProps = {
    onPress: () => void;
    style?: ViewStyle;
    iconName?: keyof typeof Ionicons.glyphMap;
    badge?: string | number;
    badgeStyle?: ViewStyle;
    disabled?: boolean;
};

const FAB: React.FC<FABProps> = ({ onPress, style, iconName = 'add', badge, badgeStyle, disabled = false }) => {
    const theme = useTheme();

    return (
        <View style={[styles.container, style]}>
            <PaperFAB
                icon={({ size, color }) => <Ionicons name={iconName} size={size} color={color} />}
                onPress={onPress}
                mode="elevated"
                style={[styles.fab, { backgroundColor: theme.colors.background }]}
                color={theme.colors.onPrimaryContainer}
                disabled={disabled}
            />
            {badge && (
                <Badge style={[styles.badge, badgeStyle]} size={24}>
                    {badge}
                </Badge>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 24,
        right: 24,
    },
    fab: {
        // FAB styling already handled by react-native-paper
    },
    badge: {
        position: 'absolute',
        top: -6,
        right: -6,
    },
});

export default FAB;
