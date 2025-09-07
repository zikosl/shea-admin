import { StyleService, Button, useStyleSheet, useTheme, Layout, Text } from '@ui-kitten/components';
import { View, Platform, StatusBar, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm, Controller } from "react-hook-form";
import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import Input from '@/components/ui/input';
import { LoadingIndicator, PinIcon, MapPinIcon } from '@/extra/icons';
import { Header } from '@/components/ui/header';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAuth } from '@/hooks/use-auth';
import { toast } from 'sonner-native';
import { router } from 'expo-router';

const locationSchema = z.object({
    address: z.string().min(5, "Address must be at least 5 characters"),
    latitude: z.number({
        required_error: "Please specify your location"
    }),
    longitude: z.number({
        required_error: "Please specify your location"
    }),
});

export default function LocationUpdateScreen() {
    const styles = useStyleSheet<any>(themedStyles);
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const { updateProfile, profile } = useAuth();
    const [isFetchingLocation, setIsFetchingLocation] = useState(false);
    const [locationError, setLocationError] = useState<string | null>(null);

    const { control, handleSubmit, setValue, formState: { errors, isSubmitting }, getValues } = useForm({
        resolver: zodResolver(locationSchema),
        defaultValues: { address: profile?.address, latitude: profile?.latitude, longitude: profile?.longitude }
    });

    useEffect(() => {
        if (errors && Object.keys(errors).length > 0) {
            const firstError = Object.values(errors)[0];
            if (firstError && typeof firstError.message === 'string') {
                toast.error(firstError.message);
            }
        }
    }, [errors])
    const fetchCurrentLocation = async () => {
        setIsFetchingLocation(true);
        setLocationError(null);

        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setLocationError('Location permission denied');
                return;
            }

            const location = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });
            setValue('latitude', location.coords.latitude);
            setValue('longitude', location.coords.longitude);

            // Reverse geocode to get address
            const addressList = await Location.reverseGeocodeAsync({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            });
            if (addressList.length > 0) {
                const address = addressList[0];
                const formattedAddress = [
                    address.street,
                    address.city,
                    address.region,
                    address.country
                ].filter(Boolean).join(', ');

                setValue('address', formattedAddress);
            }
        } catch (error) {
            setLocationError('Failed to get location');
        } finally {
            setIsFetchingLocation(false);
        }
    };

    const onSubmit = async (data: any) => {
        try {
            await updateProfile(data)
            toast.success("Profile update successfully")
            router.back();
        } catch (error: any) {
            toast.error(error.message)
        }
    };
    return (
        <Layout style={styles.container} level='1'>
            <View style={{
                backgroundColor: theme['background-basic-color-1'],
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top
            }}>
                <Header
                    title='Update Location'
                />
            </View>

            <View style={styles.formContainer}>
                <View style={styles.locationButtonContainer}>
                    <Button
                        style={styles.locationButton}
                        appearance='filled'
                        status='primary'
                        accessoryLeft={isFetchingLocation ? LoadingIndicator : PinIcon}
                        onPress={fetchCurrentLocation}
                        disabled={isFetchingLocation}
                    >
                        {isFetchingLocation ? 'Detecting Location...' : 'Use Current Location'}
                    </Button>

                    <View style={styles.dividerContainer}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText} appearance='hint'>OR</Text>
                        <View style={styles.dividerLine} />
                    </View>
                </View>

                {locationError && (
                    <Text status='danger' style={styles.errorText}>{locationError}</Text>
                )}


                <Input
                    control={control}
                    name='address'
                    label="Full Address"
                    placeholder="Enter your complete address"
                    status={errors.address ? 'danger' : 'basic'}
                    caption={errors.address?.message}
                    style={styles.input}
                    accessoryRight={MapPinIcon}
                    multiline
                    numberOfLines={3}
                />

                <Button
                    style={styles.submitButton}
                    status='primary'
                    size='large'
                    onPress={handleSubmit(onSubmit)}
                    accessoryLeft={isSubmitting ? LoadingIndicator : undefined}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Saving...' : 'Save Location'}
                </Button>

                {(!!getValues("latitude") && !!getValues("longitude")) && (
                    <View style={styles.coordinatesContainer}>
                        <MapPinIcon fill={theme['color-primary-500']} style={styles.pinIcon} />
                        <Text style={styles.coordinatesText} category='c1'>
                            Detected at: {getValues("latitude")?.toFixed(6)}, {getValues("longitude")?.toFixed(6)}
                        </Text>
                    </View>
                )}
            </View>
        </Layout>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        backgroundColor: 'background-basic-color-1',
    },
    formContainer: {
        flex: 1,
        padding: 24,
    },
    locationButtonContainer: {
        marginBottom: 24,
    },
    locationButton: {
        borderRadius: 12,
    },
    input: {
        marginBottom: 16,
    },
    submitButton: {
        marginTop: 16,
        borderRadius: 12,
    },
    coordinatesContainer: {
        marginTop: 24,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 12,
        backgroundColor: 'color-primary-transparent-100',
        borderRadius: 12,
    },
    coordinatesText: {
        color: 'color-primary-700',
        marginLeft: 8,
    },
    pinIcon: {
        width: 20,
        height: 20,
    },
    errorText: {
        marginTop: 8,
        marginBottom: 16,
        textAlign: 'center',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: 'border-basic-color-4',
    },
    dividerText: {
        marginHorizontal: 12,
        color: 'text-hint-color',
    },
});