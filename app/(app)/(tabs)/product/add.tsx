import { StyleService, Button, useStyleSheet, Divider, useTheme, IndexPath, Spinner } from '@ui-kitten/components';
import { View, Platform, StatusBar, Alert, Image, Pressable, RefreshControl, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm } from "react-hook-form";
import { LoadingIndicator, PlusIcon, UploadIcon } from '@/extra/icons';
import Input from '@/components/ui/input';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useState } from 'react';
import Select from '@/components/ui/select';
import { productTypeController } from '@/controller/product-type';
import { brandController } from '@/controller/brand';
import { Select as CustomSelect, SelectItem, SelectProps } from '@ui-kitten/components';
import { categoryController } from '@/controller/category';
import { useUploadFile } from '@/hooks/use-upload-file';
import { FILE_UPLOAD } from '@/api/mutations';
import { use$ } from "@legendapp/state/react"
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { productController } from '@/controller/product';
import { toast } from 'sonner-native';
import { router } from 'expo-router';

const schema = z.object({
    brand_id: z.number({
        required_error: "Please select a brand"
    }),
    image: z.string(
        {
            required_error: "image is required",
        }
    ),
    name: z.string(
        {
            required_error: "name is required",
        }
    ),
    price: z.number(
        {
            required_error: "price is required",
        }
    ),
});

export default function NewScreen() {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();
    const error = use$(productController.error.get());
    const theme = useTheme();
    const currentProductType = use$(() => productTypeController.currentProductType.get());
    const { control, handleSubmit, setValue, reset, clearErrors,
        formState: { errors },
    } = useForm({ resolver: zodResolver(schema) });

    useEffect(() => {
        if (errors.image?.message) {
            toast.error(errors.image.message)
            clearErrors("image");
        }
    }, [errors.image])

    const onSubmit = async (data: any) => {
        data.product_type_id = currentProductType?.id;
        await productController.post(data);
        if (error) {
            toast.error("Product Cannot added")
        }
        else {
            reset();
            setImage(null);
            router.replace("./products");
            toast.success("Product added successfully")
        }
    }

    const [image, setImage] = React.useState<string | null>(null);
    const [refreshing, setRefreshing] = React.useState(false);

    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);

    const brands = use$(() => brandController.get())
    const loading = use$(() => productController.loading.get())

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        // Refresh all your data here
        Promise.all([
            brandController.list()
        ]).finally(() => {
            setRefreshing(false);
        });
    }, []);


    useEffect(() => {
        if (uploadedFiles.length > 0) {
            setValue('image', uploadedFiles[0].url)
        }
    }, [uploadedFiles])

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

    return (
        <ScrollView
            style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={[theme['color-primary-default']]}
                    tintColor={theme['color-primary-default']}
                />
            }
            contentContainerStyle={styles.scrollContainer}
        >
            {
                isUploading && <View style={{ width: "110%", backgroundColor: "#191919dd", height: "110%", zIndex: 999999, position: "absolute", top: 0, left: 0, justifyContent: "center", alignItems: "center" }}>
                    <LoadingIndicator />
                </View>
            }
            <Pressable
                onPress={pickImage}
                style={[styles.imageButton, !image && { justifyContent: "center", alignItems: "center" }]}
            >
                {image ?
                    <Image source={{ uri: image }}
                        style={styles.image}
                    /> :
                    <UploadIcon fill={theme['color-basic-600']} style={[styles.icon, image && styles.activeIcon]} />
                }
            </Pressable>
            <Input name='name' label={"Name"} control={control} />
            <Input name='price' keyboardType="numeric" onChangeText={(v) => setValue("price", parseFloat(v))} placeholder='100.00' label={"Price"} control={control} />
            <Select name="brand_id" label={"Brand"} data={brands} control={control} />
            <Divider />
            <View style={{ flexDirection: "row", gap: 10 }}>
                {
                    router.canGoBack() && <Button
                        style={styles.button}
                        status="primary"
                        onPress={() => router.back()}

                    >
                        Cancel
                    </Button>
                }
                <Button
                    style={[loading && { opacity: .7 }, { flex: 1 }]}
                    status={loading ? 'basic' : 'primary'}
                    onPress={handleSubmit(onSubmit)}
                    accessoryLeft={loading ? () => <Spinner size='tiny' status='basic' /> : PlusIcon}
                    disabled={loading}
                >
                    Create Product
                </Button>
            </View>
        </ScrollView>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        backgroundColor: 'background-basic-color-1',
    },
    scrollContainer: {
        paddingHorizontal: 10,
        gap: 10,
        position: "relative",
        paddingBottom: 20
    },
    icon: {
        width: 50,
        height: 50,
    },
    text: {
        color: "text-basic-color"
    },
    imageButton: {
        width: "auto",
        height: 200,
        backgroundColor: "background-basic-color-4",
        borderRadius: 10,
        borderStyle: "dashed",
        borderWidth: 2,
        borderColor: "border-basic-color-5",
        position: "relative",
        overflow: "hidden"
    },
    image: {
        width: "auto",
        height: 200,
        opacity: .7
    },
    button: {
        backgroundColor: "color-danger-default",
        borderColor: "transparent",
        flex: 1
    },
    activeIcon: {
        position: "absolute",
        top: "50%",
        left: "50%",
        zIndex: 10,
        transform: [{ translateX: "-50%" }, { translateY: "-200%" }],
    }
});