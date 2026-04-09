import { FILE_UPLOAD } from '@/api/mutations';
import { FormHeader } from '@/components/ui/form-header';
import Gallery from '@/components/ui/gallery';
import { LoadingIndicator, UploadIcon } from '@/extra/icons';
import { useUploadFile } from '@/hooks/use-upload-file';
import { useVariant } from '@/hooks/use-variant';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
    Alert,
    Dimensions,
    FlatList,
    Modal,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { Button, IconButton, Text, useTheme } from 'react-native-paper';

const { width, height } = Dimensions.get('window');
const IMAGE_URL = process.env.EXPO_PUBLIC_SRC_URL ?? "";

type VariantImage = { id: string | number; url: string };

export default function EditVariantImagesScreen() {
    const theme = useTheme();
    const router = useRouter();
    const { currentVariant, updateVariant } = useVariant();

    const [localImages, setLocalImages] = useState<string[]>(
        currentVariant?.images.map((v) => v.url) ?? []
    );
    const [uploadedImages, setUploadedImages] = useState<string[]>([]);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const flatListRef = useRef<FlatList<string>>(null);

    const maxItems = 10;
    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);

    useEffect(() => {
        if (!currentVariant) return;

        setLocalImages(currentVariant.images.map((image) => image.url));
        setUploadedImages([]);
    }, [currentVariant]);

    useEffect(() => {
        if (uploadedFiles.length > 0) {
            const urls = uploadedFiles.map((f) => f.url);
            setUploadedImages((prev) => [...prev, ...urls]);
            setLocalImages((prev) => prev.slice(uploadedFiles.length));
        }
    }, [uploadedFiles]);

    const pickImages = useCallback(async () => {
        if (localImages.length + uploadedImages.length >= maxItems) {
            Alert.alert('Limit reached', `You can only upload up to ${maxItems} images.`);
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsMultipleSelection: true,
            quality: 1,
        });

        if (!result.canceled) {
            const assets = result.assets ?? [];
            const availableSlots = maxItems - (localImages.length + uploadedImages.length);
            const selectedAssets = assets.slice(0, availableSlots);

            const newLocalUris: string[] = [];
            const files = selectedAssets.map((asset) => {
                const localUri = asset.uri;
                newLocalUris.push(localUri);

                const filename = localUri.split('/').pop() ?? `${Date.now()}.jpg`;
                const match = /\.(\w+)$/.exec(filename);
                const type = match ? `image/${match[1]}` : `image`;

                return { uri: localUri, name: filename, type };
            });

            setLocalImages((prev) => [...prev, ...newLocalUris]);
            uploadFiles(files);
        }
    }, [localImages, uploadedImages, uploadFiles]);

    const galleryImages: VariantImage[] = [
        ...uploadedImages.map((url, i) => ({ id: `uploaded-${i}-${url}`, url })),
        ...localImages.map((uri, i) => ({ id: `local-${i}-${uri}`, url: uri })),
    ];

    const removeImage = (idOrUrl: string | number) => {
        const asString = String(idOrUrl);
        if (uploadedImages.includes(asString)) {
            setUploadedImages((prev) => prev.filter((u) => u !== asString));
            return;
        }
        setLocalImages((prev) => prev.filter((u) => u !== asString));
    };

    const openPreviewAt = (index: number) => setPreviewIndex(index);

    useEffect(() => {
        if (previewIndex === null) return;

        try {
            flatListRef.current?.scrollToIndex({ index: previewIndex, animated: false });
        } catch { }
    }, [previewIndex]);

    const handleSave = () => {
        if (!currentVariant) return;
        const finalImages = [...uploadedImages, ...localImages];
        updateVariant({ images: finalImages }, Number(currentVariant.id));
        router.back();
    };

    if (!currentVariant) return null;

    return (
        <>
            <FormHeader title="Edit Images" />

            <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
                {galleryImages.length > 0 ? (
                    <>
                        <Gallery images={galleryImages} showThumbnails />

                        <View style={styles.grid}>
                            {galleryImages.map((img, idx) => (
                                <Pressable
                                    key={String(img.id)}
                                    onPress={() => openPreviewAt(idx)}
                                    style={[
                                        styles.imageBox,
                                        { borderColor: theme.colors.outline },
                                    ]}
                                >
                                    <Image
                                        source={{ uri: IMAGE_URL + img.url }}
                                        style={styles.image}
                                        contentFit="cover"
                                    />
                                    <TouchableOpacity
                                        style={styles.removeBtn}
                                        onPress={() => removeImage(img.url)}
                                    >
                                        <IconButton
                                            icon="close"
                                            size={16}
                                            iconColor={theme.colors.onPrimary}
                                            style={{
                                                backgroundColor: theme.colors.primary,
                                                margin: 0,
                                            }}
                                        />
                                    </TouchableOpacity>
                                </Pressable>
                            ))}

                            {galleryImages.length < maxItems && (
                                <Pressable
                                    onPress={pickImages}
                                    style={[
                                        styles.imageBox,
                                        {
                                            borderColor: theme.colors.outline,
                                            backgroundColor: theme.colors.surfaceVariant,
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                        },
                                    ]}
                                >
                                    <UploadIcon color={theme.colors.onSurfaceVariant} />
                                </Pressable>
                            )}
                        </View>
                    </>
                ) : (
                    <>
                        <Text
                            style={{
                                color: theme.colors.onSurfaceVariant,
                                marginBottom: 16,
                                textAlign: 'center',
                            }}
                        >
                            No images yet
                        </Text>
                        <Button
                            icon="image-plus"
                            mode="outlined"
                            onPress={pickImages}
                            style={{ marginBottom: 16 }}
                        >
                            Add Image
                        </Button>
                    </>
                )}

                <Button
                    mode="contained"
                    onPress={handleSave}
                    disabled={galleryImages.length === 0 || isUploading}
                    style={{ marginTop: 16 }}
                >
                    Save Changes
                </Button>
            </View>

            <Modal
                visible={previewIndex !== null}
                transparent
                animationType="fade"
                onRequestClose={() => setPreviewIndex(null)}
            >
                <View
                    style={[
                        styles.previewOverlay,
                        { backgroundColor: theme.colors.backdrop },
                    ]}
                >
                    <FlatList
                        ref={flatListRef}
                        data={galleryImages.map((g) => IMAGE_URL + g.url)}
                        keyExtractor={(item, idx) => item + idx}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        getItemLayout={(_, index) => ({
                            length: width,
                            offset: width * index,
                            index,
                        })}
                        renderItem={({ item }) => (
                            <View
                                style={{
                                    width,
                                    height,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <Image
                                    source={{ uri: item }}
                                    style={styles.previewImage}
                                    contentFit="contain"
                                />
                            </View>
                        )}
                    />
                    <IconButton
                        icon="close"
                        size={24}
                        iconColor={theme.colors.onPrimary}
                        onPress={() => setPreviewIndex(null)}
                        style={{
                            position: 'absolute',
                            top: 40,
                            right: 20,
                            backgroundColor: theme.colors.primary,
                        }}
                    />
                </View>
            </Modal>

            {isUploading && (
                <View
                    style={[
                        styles.overlay,
                        { backgroundColor: theme.colors.backdrop },
                    ]}
                >
                    <LoadingIndicator />
                </View>
            )}
        </>
    );
}

const styles = StyleSheet.create({
    container: { padding: 16, flex: 1 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
    imageBox: {
        width: 100,
        height: 100,
        margin: 5,
        borderRadius: 10,
        borderWidth: 1,
        overflow: 'hidden',
    },
    image: { width: '100%', height: '100%' },
    removeBtn: { position: 'absolute', top: 2, right: 2 },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    previewOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    previewImage: { width: width, height: height * 0.8 },
});
