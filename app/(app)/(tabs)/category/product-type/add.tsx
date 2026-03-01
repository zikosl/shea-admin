import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React from 'react';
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
import { useCategory } from '@/hooks/use-category';
import { useProductType } from '@/hooks/use-product-type';

const schema = z.object({
    name: z.string({ error: 'Name is required' }),
    name_ar: z.string({ error: 'ٍArabic Name is required' }),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();

    const { error, createProductType, loading } = useProductType();
    const { currentCategory } = useCategory();

    if (!currentCategory) return;
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({ resolver: zodResolver(schema) });
    console.log(errors)



    const onSubmit = async (data: any) => {
        await createProductType({ ...data, category_id: currentCategory.id });

        if (error) {
            toast.error('Sub Category cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Sub Category added successfully');
        }
    };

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
            <FormHeader title="Add Sub Category" />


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
                    Create
                </Button>
            </View>
        </View>
    );
}
