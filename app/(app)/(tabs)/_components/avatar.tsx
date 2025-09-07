import React, { useEffect } from 'react';
import { View, Pressable, StyleSheet, Image } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { useUploadFile } from '@/hooks/use-upload-file';
import * as ImagePicker from 'expo-image-picker';
import { FILE_UPLOAD } from '@/api/mutations';
import { useTheme } from '@ui-kitten/components';

const Avatar = ({
    source,
    size = 80,
    onEdit,
    setIsUploading,
}: {
    source: { uri: string };
    size?: number;
    onEdit: (value: any) => void;
    setIsUploading?: (_: any) => void
}) => {
    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);
    const [image, setImage] = React.useState<string | null>(null);
    const theme = useTheme()

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos', 'livePhotos'],
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            let localUri = result.assets[0].uri;
            let filename = localUri.split('/').pop() ?? "";

            let match = /\.(\w+)$/.exec(filename);
            let type = match ? `image/${match[1]}` : `image`;
            uploadFiles([{ uri: localUri, name: filename, type }])
            setImage(localUri);
        }
    };
    useEffect(() => {
        if (setIsUploading) setIsUploading(isUploading)
    }, [isUploading])
    useEffect(() => {
        if (uploadedFiles.length > 0) {
            onEdit(uploadedFiles[0].url)
        }
    }, [uploadedFiles])
    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Image
                source={source}
                style={[styles.image, { borderRadius: size / 2 }]}
            />

            <Pressable
                onPress={pickImage}
                style={[styles.editBadge, { backgroundColor: theme["color-primary-500"] }]}
            >
                <Icon name="camera" size={size * 0.25} color={theme['color-basic-100']} />
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    editBadge: {
        position: 'absolute',
        bottom: -4,
        right: -4,
        padding: 6,
        borderRadius: 16,
        elevation: 2,
    },
});

export default Avatar