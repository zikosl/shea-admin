import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Chip, Text, useTheme } from 'react-native-paper';

type InfoCardProps = {
    name: string;
    description?: string;
    chips?: string[]
};

export const InfoCard: React.FC<InfoCardProps> = ({ name, description, chips }) => {
    const theme = useTheme();

    return (
        <Card style={[styles.card, { backgroundColor: theme.colors.surface }]}>
            <Card.Content>
                <Text variant="titleLarge" style={{ marginBottom: 6 }}>
                    {name}
                </Text>
                {description && (
                    <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
                        {description}
                    </Text>
                )}
                <View style={styles.chipRow}>
                    {chips?.map((v, key) => (
                        <Chip
                            key={key}
                            mode="flat"
                            style={[
                                styles.chip,
                                { backgroundColor: theme.colors.secondaryContainer },
                            ]}
                            textStyle={[
                                styles.chipText,
                                { color: theme.colors.onSecondaryContainer },
                            ]}
                        >
                            {v}
                        </Chip>
                    ))}
                </View>
            </Card.Content>
        </Card>
    );
};

const styles = StyleSheet.create({
    card: { margin: 12, borderRadius: 12 },
    chipRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 10,
    },
    chip: {
        height: 32,
        borderRadius: 999,
        marginRight: 6,
        // marginBottom: 6,
    },
    chipText: {
        fontWeight: "600",
        fontSize: 13,
    },
});
