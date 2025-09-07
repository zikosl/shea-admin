import { StyleService, Button, useStyleSheet, Divider, useTheme, IndexPath, Spinner } from '@ui-kitten/components';
import { View, Platform, StatusBar, Alert, Image, Pressable, RefreshControl, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm } from "react-hook-form";
import { EditIcon, LoadingIndicator, PlusIcon, UploadIcon } from '@/extra/icons';
import Input from '@/components/ui/input';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useMemo, useState } from 'react';
import Select from '@/components/ui/select';
import { productTypeController } from '@/controller/product-type';
import { brandController } from '@/controller/brand';
import { Select as CustomSelect, SelectItem, SelectProps } from '@ui-kitten/components';
import { useUploadFile } from '@/hooks/use-upload-file';
import { FILE_UPLOAD } from '@/api/mutations';
import { use$ } from "@legendapp/state/react"
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { productController } from '@/controller/product';
import { toast } from 'sonner-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { Header } from '@/components/ui/header';

const schema = z.object({
    brand_id: z.number({
        required_error: "Please select a brand"
    }),
    image: z.string(
        {
            required_error: "image is required",
        }
    ),
    price: z.number(
        {
            required_error: "price is required",
        }
    ),
    name: z.string(
        {
            required_error: "name is required",
        }
    ),
    product_type_id: z.number({
        required_error: "Please select a product type"
    }),
});

export default function MainScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const error = use$(productController.error);
    const product = use$(productController.currentProduct);
    useEffect(() => {
        productController.get(parseInt(id)).then()
    }, [])
    if (error)
        return <Redirect href={"../products"} />
    if (!product)
        return <View style={{ flexDirection: "column", flex: 1, backgroundColor: "white", justifyContent: "center", alignItems: "center", gap: 16 }}>
            <Spinner />
            <Text>Please Wait ...</Text>
        </View>
    if (product)
        return <Screen product={product} />

}
function Screen({ product }: { product: Product }) {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();
    const error = use$(productController.error.get());
    const theme = useTheme();
    const { control, handleSubmit, setValue, getValues, reset, clearErrors,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema), defaultValues: {
            name: product.name,
            image: product.image,
            price: parseFloat(product.price),
            product_type_id: parseInt(product.product_type_id),
            brand_id: parseInt(product.brand_id)
        }
    });

    useEffect(() => {

        if (errors.image?.message) {
            toast.error(errors.image.message)
            clearErrors("image");
        }
    }, [errors.image])
    const onSubmit = async (data: any) => {
        await productController.put(data, parseInt(product.id));
        if (error) {
            toast.error("Product Cannot added")
        }
        else {
            reset();
            setImage(null);
            router.replace("../products");
            toast.success("Product updated successfully")
        }
    }

    const [image, setImage] = React.useState<string | null>(process.env.EXPO_PUBLIC_SRC_URL + product.image);
    const [refreshing, setRefreshing] = React.useState(false);

    const { uploadFiles, isUploading, uploadedFiles } = useUploadFile(FILE_UPLOAD);

    const productTypes = use$(() => productTypeController.get())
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
            style={[styles.container]}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={[theme['color-primary-default']]}
                    tintColor={theme['color-primary-default']}
                />
            }
            stickyHeaderIndices={[0]}
            contentContainerStyle={styles.scrollContainer}
        >
            <View style={[{ paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }, styles.header]}>
                <Header title={product.name} />
            </View>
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
            <Input name='price' keyboardType="numeric" defaultValue={getValues("price").toString()} onChangeText={(v) => setValue('price', parseFloat(v))} label={"Price"} control={control} />
            <Select name="product_type_id" label={"Product Type"} data={productTypes} control={control} />
            <Select name="brand_id" label={"Brand"} data={brands} control={control} />
            <Divider />
            <Button
                style={[styles.button, loading && { opacity: .7 }]}
                status={loading ? 'basic' : 'primary'}
                onPress={handleSubmit(onSubmit)}
                accessoryLeft={loading ? () => <Spinner size='tiny' status='basic' /> : EditIcon}
                disabled={loading}
            >
                Update Product
            </Button>
        </ScrollView>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        backgroundColor: 'background-basic-color-1',
    },
    header: {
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
        alignSelf: "center"
    },
    activeIcon: {
        position: "absolute",
        top: "50%",
        left: "50%",
        zIndex: 10,
        transform: [{ translateX: "-50%" }, { translateY: "-200%" }],
    }
});