import { FormHeader } from '@/components/ui/form-header';
import Input from '@/components/ui/input';
import TextArea from '@/components/ui/text-area';
import { useVariant } from '@/hooks/use-variant';
import { useRouter } from 'expo-router'; // or useNavigation from @react-navigation/native
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, useTheme } from 'react-native-paper';

type EditVariantForm = {
    name: string;
    sku: string;
};

export default function EditVariantScreen() {
    const { currentVariant: variant, updateVariant } = useVariant();
    const theme = useTheme()
    const router = useRouter(); // if you use expo-router
    // const navigation = useNavigation(); // if using react-navigation

    const {
        control,
        handleSubmit,
        reset,
        formState: { isSubmitting },
    } = useForm<EditVariantForm>({
        defaultValues: {
            name: variant?.name ?? '',
            sku: variant?.sku ?? '',
        },
    });

    useEffect(() => {
        if (!variant) return;

        reset({
            name: variant.name,
            sku: variant.sku,
        });
    }, [reset, variant]);

    const onSubmit = (data: EditVariantForm) => {
        if (!variant) return;
        updateVariant(data, Number(variant.id))
        router.back()
        // TODO: Save variant to backend
    };

    if (!variant) return null;

    return (
        <>
            {/* Appbar Header */}
            <FormHeader title="Edit Variant" />

            <ScrollView
                style={{ backgroundColor: theme.colors.background }}
                contentContainerStyle={[styles.container,]}
                keyboardShouldPersistTaps="handled"
            >
                {/* Variant Name */}
                <Input
                    name="name"
                    control={control}
                    label="Variant Name"
                    placeholder="Enter variant name"
                />

                {/* Variant Description */}
                <TextArea
                    name="sku"
                    control={control}
                    label="SKU"
                    placeholder="Write variant sku..."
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
