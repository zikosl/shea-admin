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
import ImageUpload from '@/components/ui/image-upload';
import Input from '@/components/ui/input';
import { IMAGE_URL } from '@/constants/utile';
import { PlusIcon } from '@/extra/icons';
import { useCategory } from '@/hooks/use-category';

const schema = z.object({
    image: z.string('image is required'),
    name: z.string({ error: 'Name is required' }),
    name_ar: z.string({ error: 'ٍArabic Name is required' }),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { error, updateCategory, currentCategory, loading } = useCategory();

    const {
        control,
        handleSubmit,
        reset,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            name: currentCategory?.name ?? '',
            name_ar: currentCategory?.name_ar ?? '',
            image: currentCategory ? IMAGE_URL + currentCategory.image : '',
        }
    });

    useEffect(() => {
        if (!currentCategory) return;
        reset({
            name: currentCategory.name,
            name_ar: currentCategory.name_ar,
            image: IMAGE_URL + currentCategory.image,
        });
    }, [currentCategory, reset]);

    const onSubmit = async (data: any) => {
        if (!currentCategory) return;
        data.image = data.image.replace(IMAGE_URL, "");
        await updateCategory(data, Number(currentCategory.id));
        if (error) {
            toast.error('Category cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Category added successfully');
        }
    };

    if (!currentCategory) return null;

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
            <FormHeader title="Edit Category" />

            {/* Image Upload */}
            <ImageUpload name="image" control={control} />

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
