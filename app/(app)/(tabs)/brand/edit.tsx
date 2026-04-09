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
import { useBrand } from '@/hooks/use-brand';

const schema = z.object({
    image: z.string('image is required'),
    name: z.string({ error: 'Name is required' }),
    name_ar: z.string({ error: 'ٍArabic Name is required' }),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { error, updateBrand, currentBrand, loading } = useBrand();

    const {
        control,
        handleSubmit,
        reset,
    } = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            name: currentBrand?.name ?? '',
            name_ar: currentBrand?.name_ar ?? '',
            image: currentBrand ? IMAGE_URL + currentBrand.image : '',
        }
    });

    useEffect(() => {
        if (!currentBrand) return;
        reset({
            name: currentBrand.name,
            name_ar: currentBrand.name_ar,
            image: IMAGE_URL + currentBrand.image,
        });
    }, [currentBrand, reset]);

    const onSubmit = async (data: any) => {
        if (!currentBrand) return;
        data.image = data.image.replace(IMAGE_URL, "");
        await updateBrand(data, Number(currentBrand.id));
        if (error) {
            toast.error('Brand cannot be added');
        } else {
            reset();
            router.back();
            toast.success('Brand added successfully');
        }
    };

    if (!currentBrand) return null;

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
            <FormHeader title="Edit Brand" />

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
