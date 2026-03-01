import { zodResolver } from "@hookform/resolvers/zod";
import { FlashList } from "@shopify/flash-list";
import React, { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Dimensions, Platform, StatusBar, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { toast } from "sonner-native";
import z from "zod";

import CardItem from "@/components/ui/card-item";
import { FormHeader } from "@/components/ui/form-header";
import MultiSelect from "@/components/ui/multi-select";
import MultiValueInput from "@/components/ui/multi-value-input";
import { Wizard } from "@/components/ui/wizard";
import { useAttribute } from "@/hooks/use-attribute";
import { useProduct } from "@/hooks/use-product";
import { useVariant } from "@/hooks/use-variant";
import { deleteByKey, generateData, generateVariants, mergeVariants } from "@/lib/generator";
import { router } from "expo-router";

// Constants
const schema = z.object({
    attributes: z.array(z.string()).min(1, 'At least one option is required'),
});

const { width } = Dimensions.get("window");
const ITEM_MARGIN = 8;
const NUM_COLUMNS = 3;
const ITEM_WIDTH = (width - ITEM_MARGIN * (NUM_COLUMNS + 1)) / NUM_COLUMNS;

const styles = StyleSheet.create({
    container: {
        padding: ITEM_MARGIN,
    },
    item: {
        margin: ITEM_MARGIN / 2,
    },
});

// Main Component
export default function ExampleScreen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { attributes, getAttributeById, listAttributes } = useAttribute();
    const { error, createVariant, loading } = useVariant();
    const { currentProduct } = useProduct();
    const [stepError, setStepError] = useState<Record<string, string>>({});

    if (!currentProduct) return null;

    const {
        control,
        handleSubmit,
        reset,
        trigger,
        watch,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: zodResolver(schema),
        defaultValues: { attributes: [] }
    });

    // Memoized options for MultiSelect
    const options = useMemo(
        () => attributes.map(v => ({ value: v.id.toString(), label: v.name })),
        [attributes]
    );

    const allValues = watch();
    const selectedAttributes = useWatch({ control, name: "attributes" });

    // Generate preview items

    const defaultAttributes = useMemo(() => {
        const attributes: Record<string, string[]> = {};
        currentProduct.productAttributes.map((v) => {
            if (v.values.length > 0) {
                attributes[v.attribute.id] = v.values.map(v => v.value)
            }
        })
        return attributes;
    }, [])

    const items = useMemo(() => {
        const updated = mergeVariants(deleteByKey(allValues, "attributes"), defaultAttributes);
        const result = generateVariants(updated, defaultAttributes);
        console.log(result)
        return result;
    }, [allValues, defaultAttributes]);
    // Dynamic schema based on selected attributes
    const dynamicSchema = useMemo(() => {
        let shape: any = {
            attributes: z.array(z.string()).min(1),
        };
        selectedAttributes?.forEach((attr: string) => {
            const name = getAttributeById(attr)?.name;
            shape[attr.toString()] = z.array(z.string()).min(1, `${name} is required`);
        });
        return z.object(shape);
    }, [selectedAttributes]);

    const dynamicResolver = zodResolver(dynamicSchema);

    // Wizard step change handler
    const onStepChange = (_: number) => { };

    // Submit handler
    const onSubmit = async (_: any) => {
        const updated = deleteByKey(allValues, "attributes");
        const data = generateData(updated);
        await createVariant(Number(currentProduct.id), data);
        if (error) {
            toast.error('Variants cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Variants added successfully');
        }
    };
    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
            }}
        >
            <FormHeader title="Add Variant" />
            <Wizard
                initialIndex={0}
                onStepChange={onStepChange}
                loading={loading}
                onFinish={handleSubmit(onSubmit)}
            >
                <Wizard.Step title="Attributes"
                    validate={
                        async () => {
                            const state = await trigger("attributes")
                            return state
                        }}
                >
                    <MultiSelect name="attributes" control={control} options={options} />
                </Wizard.Step>

                <Wizard.Step
                    title="Values"
                    validate={async () => {
                        const result = await dynamicSchema.safeParseAsync(watch());
                        if (Object.keys(defaultAttributes).length > 0)
                            return true
                        const errors: Record<string, string> = {}
                        result.error?.issues.map((v, i) => {
                            errors[v.path[0].toString()] = v.message
                        })
                        setStepError(errors)
                        return result.success;
                    }}
                >
                    {selectedAttributes?.length > 0 &&
                        selectedAttributes.map((attr: string, i: number) => (
                            <MultiValueInput
                                key={i}
                                name={attr.toString()}
                                fieldError={stepError[attr]}
                                defaultValues={defaultAttributes[attr]}
                                label={getAttributeById(attr)?.name}
                                control={control}
                            />
                        ))}
                </Wizard.Step>

                <Wizard.Step title="Preview">
                    <FlashList
                        data={items}
                        numColumns={NUM_COLUMNS}
                        estimatedItemSize={ITEM_WIDTH}
                        keyExtractor={(item, index) => `${item}-${index}`}
                        renderItem={({ item }) => (
                            <View style={styles.item}>
                                <CardItem title={item} />
                            </View>
                        )}
                        contentContainerStyle={styles.container}
                    />
                </Wizard.Step>
            </Wizard>
        </View >
    );
}