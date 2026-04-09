import { zodResolver } from "@hookform/resolvers/zod";
import React, { useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { Platform, ScrollView, StatusBar, View } from "react-native";
import { Button, IconButton, useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { z } from "zod";

import ConfirmDialog from "@/components/ui/dialog";
import FAB from "@/components/ui/fab";
import { FormHeader } from "@/components/ui/form-header";
import MultiValueInput from "@/components/ui/multi-value-input";
import { useProduct } from "@/hooks/use-product";
import { useVariant } from "@/hooks/use-variant";
import { router } from "expo-router";
import { toast } from "sonner-native";

// ✅ Schema
const schema = z.object({
    variants: z.array(
        z.array(z.string().min(1, "At least one tag is required"))
    ),
});

type FormValues = z.infer<typeof schema>;

export default function ExampleScreen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { createVariant, loading } = useVariant();
    const { currentProduct } = useProduct();
    const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

    if (!currentProduct) return null;

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        mode: "onChange",
        resolver: zodResolver(schema),
        defaultValues: {
            variants: [[]], // ✅ must match schema
        },
    });

    // ✅ Field Array for dynamic variants
    const { fields, append, remove } = useFieldArray({
        control,
        name: "variants",
    });

    // ✅ Submit handler
    const onSubmit = async (data: FormValues) => {
        const formattedData = data.variants.map((tags) => ({ tags }));
        try {
            await createVariant(Number(currentProduct.id), formattedData);
            reset();
            router.back();
            toast.success("Variants added successfully");
        } catch (err) {
            toast.error("Variants cannot be added");
        }
    };
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingTop:
                    Platform.OS === "android"
                        ? StatusBar.currentHeight
                        : insets.top,
                paddingBottom: insets.bottom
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
                            // padding: 16,
                            marginVertical: 5,
                            borderRadius: 14,
                            display: "flex",
                            flexDirection: "row",
                            gap: 1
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
            >
                Create Variants
            </Button>
            <FAB
                onPress={() => append([[]])}
                style={{ bottom: 90 }}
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