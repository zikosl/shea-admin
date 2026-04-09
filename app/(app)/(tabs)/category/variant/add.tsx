import { zodResolver } from "@hookform/resolvers/zod";
import React, { useMemo, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { Platform, ScrollView, StatusBar, View } from "react-native";
import { Button, IconButton, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import ConfirmDialog from "@/components/ui/dialog";
import FAB from "@/components/ui/fab";
import { FormHeader } from "@/components/ui/form-header";
import MultiValueInput from "@/components/ui/multi-value-input";
import { useProduct } from "@/hooks/use-product";
import { useVariant } from "@/hooks/use-variant";
import { showErrorToast } from "@/lib/handle-error";
import { router } from "expo-router";
import { toast } from "sonner-native";
import {
    createVariantFormSchema,
    CreateVariantFormValues,
    toVariantInputForm,
} from "./_lib/form";

const DEFAULT_VARIANT_VALUES: CreateVariantFormValues = {
    variants: [[]],
};

export default function AddVariantScreen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { createVariant, loading } = useVariant();
    const { currentProduct } = useProduct();
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
    const productId = useMemo(
        () => (currentProduct?.id ? Number(currentProduct.id) : null),
        [currentProduct?.id]
    );

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateVariantFormValues>({
        mode: "onChange",
        resolver: zodResolver(createVariantFormSchema),
        defaultValues: DEFAULT_VARIANT_VALUES,
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "variants",
    });

    const handleAppendVariant = () => {
        append([]);
    };

    const onSubmit = async (data: CreateVariantFormValues) => {
        if (!productId) {
            toast.error("No product selected");
            return;
        }

        try {
            await createVariant(productId, toVariantInputForm(data));
            reset(DEFAULT_VARIANT_VALUES);
            router.back();
            toast.success("Variants added successfully");
        } catch (err) {
            showErrorToast(err);
        }
    };

    if (!currentProduct || !productId) {
        return null;
    }

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingTop:
                    Platform.OS === "android"
                        ? StatusBar.currentHeight
                        : insets.top,
                paddingBottom: insets.bottom,
            }}
        >
            <FormHeader title="Add Variant" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{
                    padding: 12,
                }}
            >
                {fields.map((field, index) => (
                    <View
                        key={field.id}
                        style={{
                            marginVertical: 5,
                            borderRadius: 14,
                            display: "flex",
                            flexDirection: "row",
                            gap: 1,
                        }}
                    >
                        <View style={{ flex: 1 }}>
                            <MultiValueInput
                                callback={(v: string) => v.toUpperCase()}
                                name={`variants.${index}`}
                                control={control}
                                placeholder="Enter tags separated by commas"
                                fieldError={errors.variants?.[index]?.message}
                            />
                        </View>
                        {fields.length > 1 && (
                            <IconButton
                                icon="close"
                                size={18}
                                style={{ padding: 0, margin: 0 }}
                                iconColor={theme.colors.error}
                                onPress={() => setDeleteIndex(index)}
                            />
                        )}
                    </View>
                ))}
            </ScrollView>
            <Button
                mode="contained"
                style={{ marginHorizontal: 16 }}
                onPress={handleSubmit(onSubmit)}
                loading={loading}
                disabled={loading}
            >
                Create Variants
            </Button>
            <FAB
                onPress={handleAppendVariant}
                style={{ bottom: 90 }}
                disabled={loading}
            />
            <ConfirmDialog
                visible={deleteIndex !== null}
                title="Remove Variant"
                message="Are you sure you want to delete this variant?"
                confirmText="Delete"
                cancelText="Cancel"
                onCancel={() => setDeleteIndex(null)}
                onConfirm={() => {
                    if (deleteIndex !== null) {
                        remove(deleteIndex);
                        setDeleteIndex(null);
                    }
                }}
            />
        </View>
    );
}
