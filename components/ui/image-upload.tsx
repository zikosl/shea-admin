import { FILE_UPLOAD } from '@/api/mutations';
import { LoadingIndicator, UploadIcon } from '@/extra/icons';
import { useUploadFile } from '@/hooks/use-upload-file';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import { useController } from 'react-hook-form';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

type ImageUploadProps = {
    name: string;
    control: any;
};

export default function ImageUpload({ name, control }: ImageUploadProps) {
    const theme = useTheme();

    // hook-form controller
    const {
        field: { onChange, value },
        fieldState: { error },
    } = useController({
        name,
        control,
        defaultValue: '',
    });

    const [localImage, setLocalImage] = useState<string | null>(null);
    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);

    // update field when upload finishes
    useEffect(() => {
        if (uploadedFiles.length > 0) {
            onChange(uploadedFiles[0].url);
        }
    }, [onChange, uploadedFiles]);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            const localUri = result.assets[0].uri;
            const filename = localUri.split('/').pop() ?? '';
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : `image`;

            uploadFiles([{ uri: localUri, name: filename, type }]);
            setLocalImage(localUri);
        }
    };

    return (
        <View style={{ position: 'relative' }}>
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

            {/* Image Picker */}
            <Pressable
                onPress={pickImage}
                style={[
                    styles.imagePicker,
                    {
                        borderColor: theme.colors.outline,
                        backgroundColor: theme.colors.surfaceVariant,
                        justifyContent: localImage || value ? 'flex-start' : 'center',
                        alignItems: localImage || value ? 'flex-start' : 'center',
                    },
                ]}
            >
                {localImage || value ? (
                    <Image
                        source={{ uri: localImage || value }}
                        style={{ width: '100%', height: 200 }}
                    />
                ) : (
                    <UploadIcon color={theme.colors.onSurfaceVariant} />
                )}
            </Pressable>

            {/* Error message */}
            {error && (
                <Text style={{ color: theme.colors.error, marginTop: 4 }}>
                    {error.message}
                </Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10,
    },
    imagePicker: {
        height: 200,
        borderRadius: 10,
        borderStyle: 'dashed',
        borderWidth: 2,
        overflow: 'hidden',
    },
});
