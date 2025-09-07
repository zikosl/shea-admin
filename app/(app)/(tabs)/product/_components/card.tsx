import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Animated,
    ImageStyle,
    ViewStyle,
    TextStyle,
    Alert
} from 'react-native';
import image from "../../../../../assets/images/empty.png"
import { router } from 'expo-router';
import { productController } from '@/controller/product';
import { useStyleSheet } from '@ui-kitten/components';
const { width } = Dimensions.get('window');
const CARD_HEIGHT = 240;
const IMAGE_HEIGHT = 160;
const CARD_MARGIN = 8;


interface CardProps {
    item: Product;
    unit?: string;
    isAdmin?: boolean; // Admin mode flag
    onToggleAvailability?: (id: string, available: boolean) => void;
    onDelete?: (id: string) => void;
}

const Card: React.FC<CardProps> = ({
    item,
    unit = "DZD",
    isAdmin = false,
}) => {
    const [scaleValue] = useState<Animated.Value>(new Animated.Value(1));
    const [isAvailable, setIsAvailable] = useState(item.available);
    const styles = useStyleSheet<Styles>(themedStyle)
    useEffect(() => {
        if (item.available != isAvailable) {
            setIsAvailable(item.available)
        }
    }, [item.available])
    const handlePressIn = (): void => {
        Animated.spring(scaleValue, {
            toValue: 0.97,
            tension: 80,
            friction: 6,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = (): void => {
        Animated.spring(scaleValue, {
            toValue: 1,
            tension: 80,
            friction: 10,
            useNativeDriver: true,
        }).start();
    };

    const handleToggle = () => {
        const newStatus = !isAvailable;
        setIsAvailable(newStatus);
        productController.put({
            ...item,
            available: !item.available
        }, parseInt(item.id));
    };

    const confirmDelete = () => {
        Alert.alert(
            'Delete Product',
            'Are you sure you want to delete this product?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => productController.delete(parseInt(item.id)) }
            ]
        );
    };

    return (
        <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => isAdmin && router.navigate(`/(app)/(tabs)/product/product/${item.id}`)}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            style={styles.touchable}
        >
            <Animated.View style={[
                styles.card,
                { transform: [{ scale: scaleValue }] }
            ]}>
                <View style={styles.imageContainer}>
                    <Image
                        source={item.image ? { uri: `${process.env.EXPO_PUBLIC_SRC_URL}${item.image}` } : image}
                        style={styles.image}
                    />
                    <View style={styles.priceTag}>
                        <Text style={styles.priceText}>{parseFloat(item.price).toFixed(2)} {unit}</Text>
                    </View>

                    {/* Admin controls overlay */}
                    {isAdmin && (
                        <View style={styles.adminControls}>
                            <TouchableOpacity
                                onPress={handleToggle}
                                style={[
                                    styles.availabilityBadge,
                                    isAvailable ? styles.availableBadge : styles.unavailableBadge
                                ]}
                            >
                                <Text style={styles.badgeText}>
                                    {isAvailable ? 'Available' : 'Unavailable'}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={confirmDelete}
                                style={styles.deleteButton}
                            >
                                <Text style={styles.deleteIcon}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <View style={styles.textContainer}>
                    <Text style={styles.name} numberOfLines={2} ellipsizeMode="tail">{item.name}</Text>
                </View>
            </Animated.View>
        </TouchableOpacity>
    );
};

type Styles = {
    touchable: ViewStyle;
    card: ViewStyle;
    imageContainer: ViewStyle;
    image: ImageStyle;
    textContainer: ViewStyle;
    name: TextStyle;
    priceTag: ViewStyle;
    priceText: TextStyle;
    adminControls: ViewStyle;
    availabilityBadge: ViewStyle;
    availableBadge: ViewStyle;
    unavailableBadge: ViewStyle;
    badgeText: TextStyle;
    deleteButton: ViewStyle;
    deleteIcon: TextStyle;
}

const themedStyle = StyleSheet.create<Styles>({
    touchable: {
        marginVertical: CARD_MARGIN,
        marginHorizontal: CARD_MARGIN,
    },
    card: {
        width: (width - CARD_MARGIN * 4) / 2,
        height: CARD_HEIGHT,
        backgroundColor: 'color-basic-100',
        borderRadius: 16,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'color-basic-200',
    },
    imageContainer: {
        height: IMAGE_HEIGHT,
        backgroundColor: 'color-basic-100',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },
    image: {
        width: '80%',
        height: '80%',
        resizeMode: 'contain',
    },
    priceTag: {
        position: 'absolute',
        bottom: 12,
        right: 12,
        backgroundColor: 'color-info-default',
        borderRadius: 6,
        paddingVertical: 4,
        paddingHorizontal: 10,
    },
    priceText: {
        fontFamily: 'Inter_700Bold',
        fontSize: 14,
        color: 'color-basic-100',
        letterSpacing: 0.2,
    },
    textContainer: {
        padding: 14,
        paddingBottom: 8,
    },
    name: {
        fontSize: 18,
        fontWeight: '600',
        color: 'color-info-5',
        lineHeight: 18,
        height: 36,
    },
    adminControls: {
        position: 'absolute',
        top: 8,
        left: 8,
        right: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        zIndex: 10,
    },
    availabilityBadge: {
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 12,
        backgroundColor: 'color-success-4',
    },
    availableBadge: {
        backgroundColor: 'color-success-4',
    },
    unavailableBadge: {
        backgroundColor: 'color-danger-default',
    },
    badgeText: {
        color: 'white',
        fontSize: 12,
        fontWeight: '600',
    },
    deleteButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    deleteIcon: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Card;