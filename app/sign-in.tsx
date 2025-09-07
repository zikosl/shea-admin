import { EyeIcon, EyeOffIcon, PersonIcon } from '@/extra/icons';
import { useAuth } from '@/hooks/use-auth';
import { Button, Input, Layout, StyleService, Text, useStyleSheet } from '@ui-kitten/components';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, TouchableOpacity, View } from 'react-native';
import { toast } from 'sonner-native';

export default (): React.ReactElement => {
    const [email, setEmail] = useState<string>("zakariaslimi53@gmail.com");
    const [password, setPassword] = React.useState<string>("Azerty123@");
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const styles = useStyleSheet<any>(themedStyles);
    const { signIn, error, isAuthenticated } = useAuth();

    const togglePasswordVisibility = (): void => {
        setPasswordVisible(!passwordVisible);
    };

    const handleSignIn = async () => {
        if (!email || !password) {
            toast.error('Please enter both email and password');
            return;
        }

        setIsLoading(true);
        try {
            await signIn(email, password);
        } catch (error) {

        }
        setIsLoading(false);
    };

    useEffect(() => {
        error && toast.error(error);
    }, [error]);

    useEffect(() => {
        isAuthenticated && router.replace('/');
    }, [isAuthenticated]);
    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <Layout style={styles.card}>
                <Text category='h3' style={styles.title}>Welcome Back</Text>
                <Text appearance='hint' category='s1' style={styles.subtitle}>Sign in to your account</Text>

                <Input
                    style={styles.input}
                    placeholder='Email'
                    accessoryLeft={PersonIcon}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize='none'
                    keyboardType='email-address'
                    textContentType='emailAddress'
                />

                <Input
                    style={styles.input}
                    placeholder='Password'
                    accessoryLeft={PersonIcon}
                    accessoryRight={(props) => passwordVisible ? <EyeOffIcon {...props} onPress={togglePasswordVisibility} /> : <EyeIcon onPress={togglePasswordVisibility} {...props} />}
                    value={password}
                    secureTextEntry={!passwordVisible}
                    onChangeText={setPassword}
                    textContentType='password'
                    onSubmitEditing={handleSignIn}
                />

                <TouchableOpacity onPress={() => router.push('/reset-password')}>
                    <Text status='primary' style={styles.forgotPassword}>Forgot password?</Text>
                </TouchableOpacity>

                <Button
                    style={styles.button}
                    onPress={handleSignIn}
                    size='large'
                    disabled={isLoading}
                    accessoryLeft={isLoading ? LoadingIndicator : undefined}>
                    {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
            </Layout>
        </KeyboardAvoidingView>
    );
};

const LoadingIndicator = (props: any) => {
    const styles = useStyleSheet(themedStyles);
    return (
        <View style={[props.style, styles.indicator]}>
            <ActivityIndicator size='small' color='#FFFFFF' />
        </View>
    )
};

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'color-primary-100',
    },
    card: {
        marginHorizontal: 24,
        padding: 24,
        borderRadius: 24,
        shadowColor: 'color-basic-700',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 16,
        elevation: 5,
    },
    title: {
        textAlign: 'center',
        marginBottom: 4,
        fontWeight: '700',
    },
    subtitle: {
        textAlign: 'center',
        marginBottom: 32,
    },
    input: {
        marginBottom: 16,
        borderRadius: 12,
    },
    button: {
        marginTop: 8,
        borderRadius: 12,
        backgroundColor: 'color-primary-500',
        borderWidth: 0,
    },
    forgotPassword: {
        textAlign: 'right',
        marginBottom: 24,
        fontWeight: '500',
    },
    indicator: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});