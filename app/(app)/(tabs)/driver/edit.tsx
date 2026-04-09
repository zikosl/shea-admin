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
import { useDriver } from '@/hooks/use-driver';

const schema = z.object({
    firstname: z.string({ error: 'First Name is required' }),
    lastname: z.string({ error: 'Last Name is required' }),
    email: z.string({ error: 'ٍEmail is required' }),
});

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();

    const { error, currentDriver, updateDriver, loading } = useDriver();

    const {
        control,
        handleSubmit,
        reset,
    } = useForm({
        resolver: zodResolver(schema), defaultValues: {
            email: currentDriver?.user.email ?? '',
            firstname: currentDriver?.firstname ?? '',
            lastname: currentDriver?.lastname ?? '',
        }
    });

    useEffect(() => {
        if (!currentDriver) return;
        reset({
            email: currentDriver.user.email,
            firstname: currentDriver.firstname,
            lastname: currentDriver.lastname,
        });
    }, [currentDriver, reset]);

    const onSubmit = async (data: any) => {
        if (!currentDriver) return;
        await updateDriver(data, Number(currentDriver.id));

        if (error) {
            toast.error('Driver cannot be updated');
        } else {
            reset();
            router.back();
            toast.success('Driver updated successfully');
        }
    };

    if (!currentDriver) return null;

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
            <FormHeader title="Edit Driver" />


            {/* Form Fields */}
            <Input name="firstname" label="First Name" control={control} />
            <Input name="lastname" label="Last Name" control={control} />
            <Input name="email" label="Email" control={control} />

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
                    Update
                </Button>
            </View>
        </View>
    );
}
