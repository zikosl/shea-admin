import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

type SectionHeaderProps = {
    title: string;
    actionLabel?: string;
    onAction?: () => void;
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, actionLabel, onAction }) => (
    <View style={styles.container}>
        <Text variant="titleMedium">{title}</Text>
        {actionLabel && (
            <Button compact onPress={onAction}>
                {actionLabel}
            </Button>
        )}
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 12,
        marginTop: 16,
    },
});
