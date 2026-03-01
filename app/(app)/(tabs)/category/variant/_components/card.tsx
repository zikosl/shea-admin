import image from "@/assets/images/empty.png";
import { useVariant } from "@/hooks/use-variant";
import { router } from "expo-router";
import React from "react";
import { Dimensions, StyleSheet, View } from "react-native";
import { Chip, Card as PaperCard, Text, useTheme } from "react-native-paper";

const { width } = Dimensions.get("window");
const CARD_HEIGHT = 240;

interface CardProps {
    item: Variant;
    isAdmin?: boolean;
    name?: string;
}

const VariantCard: React.FC<CardProps> = ({ item, isAdmin = false, name }) => {
    const { getVariant, currentVariant } = useVariant();
    const onPress = () => {
        getVariant(Number(item.id));
        router.navigate(`./variant/item/${item.id}`);
    };
    const theme = useTheme();

    return (
        <PaperCard
            onPress={onPress}
            mode="elevated"
            style={[
                styles.card,
                {
                    backgroundColor: theme.colors.surface,
                    shadowColor: theme.colors.onSurface,
                },
            ]}
        >
            <PaperCard.Cover
                source={
                    item.images.length > 0
                        ? { uri: `${process.env.EXPO_PUBLIC_SRC_URL}${item.images[0].url}` }
                        : image
                }
                style={styles.image}
                resizeMode="cover"
            />

            <PaperCard.Content style={styles.content}>
                <Text
                    variant="titleMedium"
                    numberOfLines={1}
                    style={[styles.title, { color: theme.colors.onSurface }]}
                >
                    {name} — {item.name}
                </Text>

                <Text
                    variant="bodySmall"
                    numberOfLines={1}
                    style={[styles.subtitle, { color: theme.colors.onSurfaceVariant }]}
                >
                    SKU: {item.sku}
                </Text>

                <View style={styles.chipRow}>
                    {item.values.slice(0, 3).map((v, key) => (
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
                            {v.value.value}
                        </Chip>
                    ))}
                    {item.values.length > 3 && (
                        <Chip
                            mode="flat"
                            style={[
                                styles.chip,
                                { backgroundColor: theme.colors.surfaceVariant },
                            ]}
                            textStyle={styles.chipText}
                        >
                            +{item.values.length - 3}
                        </Chip>
                    )}
                </View>
            </PaperCard.Content>
        </PaperCard>
    );
};

const styles = StyleSheet.create({
    card: {
        width: (width - 32) / 2, // balanced spacing for grid
        height: CARD_HEIGHT,
        borderRadius: 16,
        margin: 8,
        overflow: "hidden",
        elevation: 3,
    },
    image: {
        height: 130,
        width: "100%",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    content: {
        paddingTop: 8,
    },
    title: {
        fontWeight: "700",
        marginBottom: 2,
    },
    subtitle: {
        marginBottom: 6,
    },
    chipRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 4,
    },
    chip: {
        height: 28,
        borderRadius: 999,
        marginRight: 6,
        marginBottom: 6,
    },
    chipText: {
        fontWeight: "500",
        fontSize: 12,
    },
});

export default VariantCard;
