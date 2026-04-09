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
import MultiSelect from '@/components/ui/multi-select';
import { PlusIcon } from '@/extra/icons';
import { useNiche } from '@/hooks/use-niche';
import { usePartner } from '@/hooks/use-partner';

const schema = z.object({
    companyName: z.string({ error: 'Company Name is required' }),
    email: z.string({ error: 'ٍEmail is required' }),
    niches: z.array(z.int()).min(1)
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();

    const { error, updatePartner, loading, currentPartner } = usePartner();
    const { niches } = useNiche();
    const {
        control,
        handleSubmit,
        reset,
    } = useForm({
        resolver: zodResolver(schema), defaultValues: {
            email: currentPartner?.user.email ?? '',
            companyName: currentPartner?.companyName ?? '',
            niches: currentPartner?.niches?.map(v => Number(v.niche_id)) ?? [],
        }
    });

    useEffect(() => {
        if (!currentPartner) return;
        reset({
            email: currentPartner.user.email,
            companyName: currentPartner.companyName,
            niches: currentPartner.niches?.map(v => Number(v.niche_id)) ?? [],
        });
    }, [currentPartner, reset]);

    const options = niches.map(v => ({ label: v.name, value: v.id }))
    const onSubmit = async (data: any) => {
        if (!currentPartner) return;
        await updatePartner(data, Number(currentPartner.id));
        if (error) {
            toast.error('Partner cannot be updated');
        } else {
            reset();
            router.back();
            toast.success('Partner updated successfully');
        }
    };

    if (!currentPartner) return null;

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
            <FormHeader title="Edit Partner" />


            {/* Form Fields */}
            <Input name="companyName" label="Company Name" control={control} />
            <Input name="email" label="Email" control={control} />
            <MultiSelect label='Niche' name="niches" control={control} options={options} />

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
