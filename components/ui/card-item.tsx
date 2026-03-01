// CardItem.tsx
import React from "react";
import { StyleSheet } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

interface CardItemProps {
    title: string;
    description?: string;
}

const CardItem: React.FC<CardItemProps> = ({ title, description }) => {
    const theme = useTheme();

    return (
        <Card
            mode="outlined"
            style={[
                styles.card,
                { borderColor: theme.colors.outlineVariant, backgroundColor: theme.colors.surface }
            ]}
        >
            <Card.Content>
                <Text variant="titleMedium" style={{ color: theme.colors.onSurface }}>
                    {title}
                </Text>
                {description && (
                    <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                        {description}
                    </Text>
                )}
            </Card.Content>
        </Card>
    );
};

export default CardItem;

const styles = StyleSheet.create({
    card: {
        borderRadius: 12,
        marginVertical: 6,
        elevation: 0, // no shadow
    },
});
