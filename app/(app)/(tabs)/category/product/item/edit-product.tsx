import { FormHeader } from '@/components/ui/form-header';
import Input from '@/components/ui/input';
import TextArea from '@/components/ui/text-area';
import { useProduct } from '@/hooks/use-product';
import { useRouter } from 'expo-router'; // or useNavigation from @react-navigation/native
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, useTheme } from 'react-native-paper';

type EditProductForm = {
    name: string;
    description: string;
};

export default function EditProductScreen() {
    const { currentProduct: product, updateProduct } = useProduct();
    const theme = useTheme();
    const router = useRouter(); // if you use expo-router
    // const navigation = useNavigation(); // if using react-navigation

    const {
        control,
        handleSubmit,
        reset,
        formState: { isSubmitting },
    } = useForm<EditProductForm>({
        defaultValues: {
            name: product?.name ?? '',
            description: product?.description ?? '',
        },
    });

    useEffect(() => {
        if (!product) return;
        reset({
            name: product.name,
            description: product.description,
        });
    }, [product, reset]);

    const onSubmit = (data: EditProductForm) => {
        if (!product) return;
        updateProduct(data, Number(product.id))
        router.back()
        // TODO: Save product to backend
    };

    if (!product) return null;

    return (
        <>
            {/* Appbar Header */}
            <FormHeader title="Edit Product" />


            <ScrollView
                style={{ backgroundColor: theme.colors.background }}

                contentContainerStyle={[styles.container]}
                keyboardShouldPersistTaps="handled"
            >
                {/* Product Name */}
                <Input
                    name="name"
                    control={control}
                    label="Product Name"
                    placeholder="Enter product name"
                />

                {/* Product Description */}
                <TextArea
                    name="description"
                    control={control}
                    label="Description"
                    placeholder="Write product details..."
                    numberOfLines={5}
                    maxLength={300}
                />

                {/* Save Button */}
                <View style={styles.buttonContainer}>
                    <Button
                        mode="contained"
                        onPress={handleSubmit(onSubmit)}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                    >
                        Save Changes
                    </Button>
                </View>
            </ScrollView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
    buttonContainer: {
        marginTop: 24,
    },
});
