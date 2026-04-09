import { ThemeToggle } from '@/components/ui/toggle-theme';
import { useAuth } from '@/hooks/use-auth';
import { useBrand } from '@/hooks/use-brand';
import { useNiche } from '@/hooks/use-niche';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { Drawer } from 'expo-router/drawer';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import {
    Avatar,
    Drawer as PaperDrawer,
    Text,
    useTheme,
} from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

function CustomDrawerContent(props: any) {
    const theme = useTheme();
    const { logout, profile } = useAuth();

    return (
        <DrawerContentScrollView
            {...props}
            contentContainerStyle={{ flex: 1, backgroundColor: theme.colors.background }}
        >
            {/* Header with avatar */}
            <View style={[styles.header, { borderColor: theme.colors.outlineVariant }]}>
                <Avatar.Text size={56} label={profile?.avatar ?? ''} />
                <View style={{ marginLeft: 12 }}>
                    <Text
                        variant="titleMedium"
                        style={{ fontWeight: '600', color: theme.colors.onBackground }}
                    >
                        {profile?.fullname}
                    </Text>
                    <Text
                        variant="bodySmall"
                        style={{ color: theme.colors.onSurfaceVariant }}
                    >
                        {profile?.email}
                    </Text>
                </View>
            </View>

            {/* Navigation items */}
            <PaperDrawer.Item
                label="Home"
                icon="home-outline"
                onPress={() => props.navigation.navigate('index')}
            />
            <PaperDrawer.Item
                label="Niche"
                icon="shape-outline"
                onPress={() => props.navigation.navigate('niche')}
            />
            <PaperDrawer.Item
                label="Brand"
                icon="tag-outline"
                onPress={() => props.navigation.navigate('brand')}
            />
            <PaperDrawer.Item
                label="Partner"
                icon="storefront-outline"
                onPress={() => props.navigation.navigate('partner')}
            />
            <PaperDrawer.Item
                label="Driver"
                icon="moped-outline"
                onPress={() => props.navigation.navigate('driver')}
            />

            {/* Footer */}
            <View style={[styles.footer, { borderColor: theme.colors.outlineVariant }]}>
                <ThemeToggle />
                <PaperDrawer.Item label="Settings" icon="cog-outline"
                    onPress={() => props.navigation.navigate('setting')}
                />
                <PaperDrawer.Item label="Logout" icon="logout" onPress={logout} />
            </View>
        </DrawerContentScrollView>
    );
}

export default function DrawerLayout() {
    const { listBrands } = useBrand();
    const { listNiches } = useNiche();

    useEffect(() => {
        listBrands();
        listNiches();
    }, [listBrands, listNiches]);

    const theme = useTheme();

    return (
        <SafeAreaProvider>
            <Drawer
                initialRouteName="niche"
                drawerContent={(props) => <CustomDrawerContent {...props} />}
                screenOptions={{
                    headerShown: false,
                    headerTitleAlign: 'center',
                    drawerStyle: {
                        backgroundColor: theme.colors.background,
                        borderRightWidth: 0,
                    },
                }}
            >
                <Drawer.Screen name="index" options={{ title: 'Home' }} />
                <Drawer.Screen name="niche" options={{ title: 'Niche' }} />
                <Drawer.Screen name="brand" options={{ title: 'Brand' }} />
                <Drawer.Screen name="partner" options={{ title: 'Partner' }} />
                <Drawer.Screen name="driver" options={{ title: 'Driver' }} />
            </Drawer>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        paddingBottom: 8,
        borderBottomWidth: StyleSheet.hairlineWidth,
    },
    section: {
        marginTop: 8,
    },
    footer: {
        marginTop: 'auto',
        borderTopWidth: StyleSheet.hairlineWidth,
    },
});
