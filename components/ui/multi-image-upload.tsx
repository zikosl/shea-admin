import { FILE_UPLOAD } from '@/api/mutations';
import { LoadingIndicator, UploadIcon } from '@/extra/icons';
import { useUploadFile } from '@/hooks/use-upload-file';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useRef, useState } from 'react';
import { useController } from 'react-hook-form';
import {
    Alert,
    Dimensions,
    FlatList,
    Image,
    Modal,
    Pressable,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';
import { IconButton, Text, useTheme } from 'react-native-paper';

const { width, height } = Dimensions.get('window');

type MultiImageUploadProps = {
    name: string;
    control: any;
};

export default function MultiImageUpload({ name, control }: MultiImageUploadProps) {
    const theme = useTheme();

    // hook-form controller
    const {
        field: { onChange, value },
        fieldState: { error },
    } = useController({
        name,
        control,
        defaultValue: [],
    });

    const [localImages, setLocalImages] = useState<string[]>([]);
    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);

    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const flatListRef = useRef<FlatList<string>>(null);

    const maxItems = 10;

    // Update form when new uploads finish
    useEffect(() => {
        if (uploadedFiles.length > 0) {
            onChange([...(value || []), ...uploadedFiles.map((f) => f.url)]);
        }
    }, [onChange, uploadedFiles, value]);

    useEffect(() => {
        if (!Array.isArray(value)) return;
        setLocalImages(value);
    }, [value]);

    useEffect(() => {
        if (previewIndex === null) return;

        try {
            flatListRef.current?.scrollToIndex({ index: previewIndex, animated: false });
        } catch { }
    }, [previewIndex]);

    const pickImages = async () => {
        if (localImages.length >= maxItems) {
            Alert.alert('Limit reached', `You can only upload up to ${maxItems} images.`);
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsMultipleSelection: true,
            quality: 1,
        });

        if (!result.canceled) {
            const assets = result.assets || [];
            const availableSlots = maxItems - localImages.length;
            const selectedAssets = assets.slice(0, availableSlots);

            const newLocalImages: string[] = [];
            const files = selectedAssets.map((asset) => {
                const localUri = asset.uri;
                newLocalImages.push(localUri);

                const filename = localUri.split('/').pop() ?? '';
                const match = /\.(\w+)$/.exec(filename);
                const type = match ? `image/${match[1]}` : `image`;

                return { uri: localUri, name: filename, type };
            });

            uploadFiles(files);
            setLocalImages((prev) => [...prev, ...newLocalImages]);
        }
    };

    const removeImage = (uri: string) => {
        const nextImages = localImages.filter((img) => img !== uri);
        setLocalImages(nextImages);
        onChange(nextImages);
    };

    return (
        <View style={{ gap: 10 }}>
            {/* Image Grid */}
            <View style={styles.grid}>
                {localImages.map((uri, index) => (
                    <Pressable
                        key={uri + index}
                        onPress={() => setPreviewIndex(index)}
                        style={[styles.imageBox, { borderColor: theme.colors.outline }]}
                    >
                        <Image source={{ uri }} style={styles.image} />
                        <TouchableOpacity
                            style={styles.removeBtn}
                            onPress={() => removeImage(uri)}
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

                {localImages.length < maxItems && (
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

            {/* Error text */}
            {error && <Text style={{ color: theme.colors.error }}>{error.message}</Text>}

            {/* Gallery Preview Modal */}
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
                        data={localImages}
                        keyExtractor={(item, index) => item + index}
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
                                    resizeMode="contain"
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
                            ...styles.previewClose,
                            backgroundColor: theme.colors.primary,
                        }}
                    />
                </View>
            </Modal>

            {/* Uploading Overlay */}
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
        </View>
    );
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    imageBox: {
        width: 100,
        height: 100,
        margin: 5,
        borderRadius: 10,
        borderWidth: 1,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    removeBtn: {
        position: 'absolute',
        top: 2,
        right: 2,
    },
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
    previewImage: {
        width: width,
        height: height * 0.8,
    },
    previewClose: {
        position: 'absolute',
        top: 40,
        right: 20,
    },
});
