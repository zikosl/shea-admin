import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
    Platform,
    StatusBar,
    View
} from 'react-native';
import {
    ActivityIndicator,
    Button,
    useTheme
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';
import { z } from 'zod';

import { FormHeader } from '@/components/ui/form-header';
import Input from '@/components/ui/input';
import { PlusIcon } from '@/extra/icons';
import { useProductType } from '@/hooks/use-product-type';

const schema = z.object({
    name: z.string({ error: 'Name is required' }),
    name_ar: z.string({ error: 'ٍArabic Name is required' }),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { error, updateProductType, currentProductType, loading } = useProductType();

    const {
        control,
        handleSubmit,
        reset,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            name: currentProductType?.name ?? '',
            name_ar: currentProductType?.name_ar ?? '',
        }
    });

    useEffect(() => {
        if (!currentProductType) return;
        reset({
            name: currentProductType.name,
            name_ar: currentProductType.name_ar,
        });
    }, [currentProductType, reset]);

    const onSubmit = async (data: any) => {
        if (!currentProductType) return;
        await updateProductType(data, Number(currentProductType.id));
        if (error) {
            toast.error('Sub Category cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Sub Category added successfully');
        }
    };

    if (!currentProductType) return null;

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                padding: 10,
                gap: 10,
                paddingTop:
                    Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
            }}
        >
            <FormHeader title="Edit Sub Category" />

            {/* Image Upload */}

            {/* Form Fields */}
            <Input name="name" label="Name" control={control} />
            <Input name="name_ar" label="Arabic Name" control={control} />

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
                    Edit
                </Button>
            </View>
        </View>
    );
}
