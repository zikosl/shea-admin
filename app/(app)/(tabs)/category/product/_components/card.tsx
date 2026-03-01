import image from "@/assets/images/empty.png";
import { useProduct } from "@/hooks/use-product";
import { router } from "expo-router";
import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { Card as PaperCard, Text, useTheme } from 'react-native-paper';

const { width } = Dimensions.get('window');
const CARD_HEIGHT = 220;

interface CardProps {
    item: ProductTemplate;
    isAdmin?: boolean;
}

const ProductCard: React.FC<CardProps> = ({ item, isAdmin = false }) => {
    const { getProduct } = useProduct()
    const onPress = () => {
        getProduct(Number(item.id))
        router.navigate(`./product/item/${item.id}`)
    }
    const theme = useTheme();
    return (
        <PaperCard
            onPress={onPress}
            style={[styles.card, { backgroundColor: theme.colors.surface }]}
        >
            <PaperCard.Cover
                source={item.images.length > 0 ? { uri: `${process.env.EXPO_PUBLIC_SRC_URL}${item.images[0].url}` } : image}
                style={styles.image}
                resizeMode="contain"
            />
            <PaperCard.Content style={styles.content}>
                <Text
                    variant="titleMedium"
                    numberOfLines={2}
                    style={{ color: theme.colors.onSurface }}
                >
                    {item.name}
                </Text>
                <Text
                    variant="bodyLarge"
                    numberOfLines={2}
                    style={{ color: theme.colors.onSurface }}
                >
                    {item.description}
                </Text>
            </PaperCard.Content>
        </PaperCard>
    );
};

const styles = StyleSheet.create({
    card: {
        width: (width - 24) / 2, // spacing between cards
        height: CARD_HEIGHT,
        borderRadius: 12,
        margin: 8,
        overflow: 'hidden',
    },
    image: {
        height: 140,
        width: '100%',
        resizeMode: 'cover',
    },
    content: {
        paddingTop: 8,
    },
});

export default ProductCard;
