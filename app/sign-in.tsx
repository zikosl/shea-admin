import Input from '@/components/ui/input';
import { EyeIcon, EyeOffIcon, LockIcon, PersonIcon } from '@/extra/icons';
import { useAuth } from '@/hooks/use-auth';
import { AppText } from '@/features/admin/ui';
import { radius, spacing } from '@/constants/design';
import { zodResolver } from '@hookform/resolvers/zod';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
} from 'react-native';
import {
    ActivityIndicator,
    Button,
    TextInput as PaperTextInput,
    useTheme,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';
import { z } from 'zod';

const signInSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Enter a valid email'),
    password: z
        .string()
        .min(1, 'Password is required'),
});

type SignInSchema = z.infer<typeof signInSchema>;

export default function SignInScreen(): React.ReactElement {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { signIn, error, isAuthenticated } = useAuth();
    const theme = useTheme();
    const insets = useSafeAreaInsets();

    const { control, handleSubmit } = useForm<SignInSchema>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    useEffect(() => {
        if (error) toast.error(error);
    }, [error]);

    useEffect(() => {
        if (isAuthenticated) router.replace('/');
    }, [isAuthenticated]);

    const onSubmit = async (values: SignInSchema) => {
        setIsLoading(true);
        try {
            await signIn(values.email, values.password);
        } catch {
            // The authentication state displays the error.
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <KeyboardAvoidingView
            style={[styles.wrapper, { paddingTop: insets.top, backgroundColor: theme.colors.background }]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[styles.container, { paddingBottom: spacing.xl + insets.bottom }]}>
                <AppText roleStyle="title" accessibilityRole="header" style={styles.title}>
                    Welcome back
                </AppText>
                <AppText tone="secondary" style={styles.subtitle}>
                    Sign in to continue
                </AppText>

                <Input
                    name="email"
                    control={control}
                    label="Email"
                    placeholder="you@company.com"
                    left={<PaperTextInput.Icon icon={() => <PersonIcon />} />}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    textContentType="emailAddress"
                    style={styles.input}
                />

                <Input
                    name="password"
                    control={control}
                    label="Password"
                    placeholder="Enter password"
                    secureTextEntry={!passwordVisible}
                    textContentType="password"
                    style={styles.input}
                    left={<PaperTextInput.Icon icon={() => <LockIcon />} />}
                    right={
                        <PaperTextInput.Icon
                            icon={() => (passwordVisible ? <EyeOffIcon /> : <EyeIcon />)}
                            forceTextInputFocus={false}
                            onPress={() => setPasswordVisible((s) => !s)}
                        />
                    }
                />

                <Button
                    mode="contained"
                    onPress={() => void handleSubmit(onSubmit)()}
                    disabled={isLoading}
                    style={styles.button}
                    contentStyle={styles.buttonContent}
                    labelStyle={{ fontWeight: '600', color: theme.colors.onPrimary }}
                    icon={
                        isLoading
                            ? () => <ActivityIndicator size="small" color={theme.colors.onPrimary} />
                            : undefined
                    }
                >
                    {isLoading ? 'Signing in…' : 'Sign in'}
                </Button>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
    },
    title: {
        textAlign: 'center',
        marginBottom: 4,
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: spacing.xxl,
    },
    input: {
        marginBottom: 16,
        backgroundColor: 'transparent',
    },
    button: {
        marginTop: 8,
        borderRadius: radius.control,
    },
    buttonContent: {
        paddingVertical: 10,
    },
});


