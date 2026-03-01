import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
    Platform,
    RefreshControl,
    ScrollView,
    StatusBar,
    View,
} from 'react-native';
import {
    ActivityIndicator,
    Button,
    Divider,
    useTheme,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';
import { z } from 'zod';

import Input from '@/components/ui/input';
import MultiImageUpload from '@/components/ui/multi-image-upload';
import Select from '@/components/ui/select';
import TextArea from '@/components/ui/text-area';
import { PlusIcon } from '@/extra/icons';
import { useBrand } from '@/hooks/use-brand';
import { useProduct } from '@/hooks/use-product';
import { useProductType } from '@/hooks/use-product-type';

const schema = z.object({
    brand_id: z.string({ error: 'Please select a brand' }),
    images: z.array(z.string()).min(1, 'At least one image is required'),
    name: z.string({ error: 'Name is required' }),
    description: z.string().nullable(),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();

    const { brands, listBrands } = useBrand()
    const { loading, createProduct, error } = useProduct()
    const { currentProductType } = useProductType()

    console.log(brands)

    const {
        control,
        handleSubmit,
        getValues,
        setValue,
        reset,
        formState: { errors },
    } = useForm({ resolver: zodResolver(schema) });

    const [refreshing, setRefreshing] = useState(false);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        listBrands().finally(() => setRefreshing(false));
    }, []);

    const onSubmit = async (data: any) => {
        data.product_type_id = currentProductType?.id;
        data.brand_id = parseInt(data.brand_id)
        // console.log(data)
        await createProduct(data);

        if (error) {
            toast.error('Product cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Product added successfully');
        }
    };

    return (
        <ScrollView
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingTop:
                    Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
            }}
            contentContainerStyle={{
                paddingHorizontal: 10,
                paddingBottom: 20,
                gap: 10,
            }}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
        >
            {/* Image Upload */}
            <MultiImageUpload name="images" control={control} />

            {/* Form Fields */}
            <Input name="name" label="Name" control={control} />
            <TextArea name="description" label="Description" control={control} />
            <Select name="brand_id" label="Brand" data={brands} control={control} />

            <Divider />

            {/* Actions */}
            <View style={{ flexDirection: 'row', gap: 10 }}>
                {router.canGoBack() && (
                    <Button
                        mode="contained-tonal"
                        style={{ flex: 1 }}
                        onPress={() => router.back()}
                    >
                        Cancel
                    </Button>
                )}

                <Button
                    mode="contained"
                    style={{ flex: 1, opacity: loading ? 0.7 : 1 }}
                    onPress={handleSubmit(onSubmit)}
                    icon={loading ? () => <ActivityIndicator size="small" /> : PlusIcon}
                    disabled={loading}
                >
                    Create Product
                </Button>
            </View>
        </ScrollView>
    );
}
