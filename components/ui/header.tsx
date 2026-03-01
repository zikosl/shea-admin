import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { Appbar, Text, useTheme } from 'react-native-paper';

type HeaderProps = {
    title: string;
    isBack?: boolean;
    onPress?: () => void;
    children?: React.ReactNode;
};

export const Header = ({ title, isBack = false, onPress, children }: HeaderProps) => {
    const navigation = useNavigation<any>();
    const theme = useTheme();

    return (
        <Appbar.Header
            style={{
                backgroundColor: theme.colors.primary,
                // borderBottomWidth: 1,
                //     borderBottomColor: theme.colors.outlineVariant,
            }}
        >
            {isBack ? (
                <Appbar.Action
                    icon={({ size, color }) => (
                        <Ionicons name="arrow-back" size={size} color={theme.colors.defaultColor} />
                    )}
                    onPress={() => { if (onPress) onPress(); else router.back() }}
                />
            ) : (
                <Appbar.Action
                    icon={({ size, color }) => (
                        <Ionicons name="menu-outline" size={size} color={theme.colors.defaultColor} />
                    )}
                    onPress={() => navigation.openDrawer()}
                />
            )}

            <Appbar.Content
                title={<Text variant="titleMedium" style={{ color: theme.colors.defaultColor }}>{title}</Text>}
                style={{ alignItems: 'center' }}
            />
            {
                children
            }
        </Appbar.Header>
    );
};
