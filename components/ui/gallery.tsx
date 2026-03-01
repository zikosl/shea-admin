import { FlashList } from "@shopify/flash-list";
import { Image } from "expo-image";
import React, { memo, useCallback, useMemo, useRef, useState } from "react";
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, StyleSheet, TouchableOpacity, View } from "react-native";
import { Card, Text, useTheme } from "react-native-paper";

const { width } = Dimensions.get("window");
const IMAGE_HEIGHT = 300;
const THUMB_SIZE = 72;
const IMAGE_URL = process.env.EXPO_PUBLIC_SRC_URL ?? "";

type ProductImage = { id: string | number; url: string };

type GalleryProps = {
    images: ProductImage[];
    initialIndex?: number;
    showThumbnails?: boolean;
    onIndexChange?: (i: number) => void;
    onEdit?: () => void;
};

const GalleryComponent = ({ images, onEdit, initialIndex = 0, showThumbnails = true, onIndexChange }: GalleryProps) => {
    const theme = useTheme();
    const [currentIndex, setCurrentIndex] = useState(Math.max(0, Math.min(initialIndex, images.length - 1)));
    const flatListRef = useRef<FlashList<ProductImage>>(null);

    // Memoize data
    const thumbnailsData = useMemo(
        () => images.map((img, i) => ({ uri: IMAGE_URL + img.url, i })),
        [images]
    );

    // Handle scroll to update index
    const handleScroll = useCallback(
        (event: NativeSyntheticEvent<NativeScrollEvent>) => {
            const offsetX = event.nativeEvent.contentOffset.x;
            const newIndex = Math.round(offsetX / width);
            if (newIndex !== currentIndex) {
                setCurrentIndex(newIndex);
                onIndexChange?.(newIndex);
            }
        },
        [currentIndex, onIndexChange]
    );

    // Handle thumbnail press
    const selectThumb = useCallback(
        (i: number) => {
            setCurrentIndex(i);
            flatListRef.current?.scrollToIndex({ index: i, animated: true });
            onIndexChange?.(i);
        },
        [onIndexChange]
    );

    return (
        <View style={styles.galleryContainer}>
            <Card style={[styles.imageCard, { backgroundColor: theme.colors.surface }]}>
                {images.length > 0 ? (
                    <FlashList<ProductImage>
                        ref={flatListRef}
                        data={images}
                        horizontal
                        pagingEnabled
                        estimatedItemSize={width}
                        showsHorizontalScrollIndicator={false}
                        keyExtractor={(item) => String(item.id)}
                        renderItem={({ item }) => (
                            <Image
                                source={{ uri: IMAGE_URL + item.url }}
                                style={styles.mainImage}
                                contentFit="cover"
                                transition={200}
                                cachePolicy="memory-disk"
                            />
                        )}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                    />
                ) : (
                    <View style={[styles.emptyPlaceholder, { backgroundColor: theme.colors.surfaceVariant }]}>
                        <Text>No image</Text>
                    </View>
                )}
                {/* Edit Button Overlay */}
                {onEdit && (
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={onEdit}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.editText}>Edit</Text>
                    </TouchableOpacity>
                )}
            </Card>

            {showThumbnails && images.length > 0 && (
                <FlashList
                    data={thumbnailsData}
                    horizontal
                    estimatedItemSize={THUMB_SIZE}
                    keyExtractor={(item) => `${item.i}-${item.uri}`}
                    contentContainerStyle={{ paddingVertical: 12 }}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            onPress={() => selectThumb(item.i)}
                            style={[
                                styles.thumbWrapper,
                                item.i === currentIndex && { borderColor: theme.colors.primary },
                            ]}
                        >
                            <Image source={{ uri: item.uri }} style={styles.thumb} contentFit="cover" cachePolicy="memory-disk" />
                        </TouchableOpacity>
                    )}
                    extraData={currentIndex}
                    showsHorizontalScrollIndicator={false}
                />
            )}
        </View>
    );
};

const Gallery = memo(GalleryComponent);

export default Gallery;

const styles = StyleSheet.create({
    galleryContainer: { width: "100%" },
    imageCard: {
        width: "100%",
        height: IMAGE_HEIGHT,
        borderRadius: 12,
        overflow: "hidden",
    },
    mainImage: { width, height: IMAGE_HEIGHT },
    emptyPlaceholder: {
        width: "100%",
        height: IMAGE_HEIGHT,
        justifyContent: "center",
        alignItems: "center",
    },
    thumbWrapper: {
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        marginHorizontal: 8,
        borderRadius: 8,
        overflow: "hidden",
        borderWidth: 2,
        borderColor: "transparent",
    },
    thumb: { width: THUMB_SIZE, height: THUMB_SIZE },
    editButton: {
        position: "absolute",
        top: 12,
        right: 12,
        backgroundColor: "rgba(0,0,0,0.6)",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    editText: {
        color: "white",
        fontWeight: "600",
    },
});
