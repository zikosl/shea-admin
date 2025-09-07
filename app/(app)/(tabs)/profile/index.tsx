import { AboutUsIcon, AnalyticIcon, ForwardIcon, HelpIcon, PrivacyIcon, SettingIcon, SignOutIcon } from '@/extra/icons';
import { useAuth } from '@/hooks/use-auth';
import { StyleService, useTheme, Button, Text, useStyleSheet, Menu, MenuItem, Layout, Toggle } from '@ui-kitten/components';
import React, { useEffect, useState } from 'react';
import { View, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { toast } from 'sonner-native';
import Avatar from '../_components/avatar';
import { router } from 'expo-router';

const IMAGE_PATH = process.env.EXPO_PUBLIC_SRC_URL ?? "";
export default function Tab() {
    const styles = useStyleSheet<any>(themedStyles);
    const insets = useSafeAreaInsets();
    const { logout, profile, updateProfile } = useAuth()
    const [image, setImage] = useState(profile?.avatar ? IMAGE_PATH + profile.avatar : "");
    useEffect(() => {
        if (profile?.avatar) {
            setImage(IMAGE_PATH + profile.avatar)
        }
    }, [profile])

    const updateImage = (value: string) => {
        setImage(IMAGE_PATH + value)
        updateProfile({
            avatar: value
        }).then(() => {
            toast.success("Image Updated successfully")
        }).catch(e => {
            setImage("")
            toast.error("Something wrong")
        })
    }

    const onCheckedChange = (): void => {
        updateProfile({
            online: !profile?.online
        });
    };

    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}>
            <Layout
                style={styles.layout}
            >
                <Layout style={styles.header}>
                    <Layout>
                        <Avatar
                            source={{ uri: image }}
                            size={120}
                            onEdit={(value) => updateImage(value)}
                        />
                    </Layout>
                    <Layout style={styles.mainLayout}>
                        <Text style={styles.text} category='h6'>{profile?.companyName}</Text>
                    </Layout>
                    <Layout>
                        <Toggle
                            checked={profile?.online}
                            onChange={onCheckedChange}
                            status="success"
                        />
                    </Layout>
                </Layout>
                <Menu
                    style={styles.menu}
                >
                    <MenuItem
                        onPress={() => router.navigate("/(app)/(tabs)/profile/edit")}
                        title='Setting'
                        accessoryRight={ForwardIcon}
                        accessoryLeft={SettingIcon}
                    />
                    <MenuItem
                        title='Statistics'
                        accessoryRight={ForwardIcon}
                        accessoryLeft={AnalyticIcon}
                    />
                    <MenuItem
                        onPress={() => router.navigate("/(app)/(tabs)/profile/privacy")}
                        title='Privacy Policy'
                        accessoryRight={ForwardIcon}
                        accessoryLeft={PrivacyIcon}
                    />
                    <MenuItem
                        onPress={() => router.navigate("/(app)/(tabs)/profile/help")}
                        title='Help'
                        accessoryRight={ForwardIcon}
                        accessoryLeft={HelpIcon}
                    />
                    <MenuItem
                        onPress={() => router.navigate("/(app)/(tabs)/profile/about")}
                        title='About us'
                        accessoryRight={ForwardIcon}
                        accessoryLeft={AboutUsIcon}
                    />
                </Menu>
            </Layout>
            <Button
                appearance='ghost'
                status='basic'
                style={styles.signout}
                onPress={logout}
                accessoryLeft={SignOutIcon}
            >
                Sign out
            </Button>
        </View>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        backgroundColor: 'background-basic-color-1',
    },
    text: {
        color: "text-basic-color"
    },
    menu: {
        flex: 1,
        margin: 8,
        backgroundColor: 'background-basic-color-1',
    },
    layout: {
        flex: 1,
    },
    header: {
        paddingVertical: 40,
        paddingHorizontal: 10,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    mainLayout: {
        flex: 1,
        paddingHorizontal: 10
    },
    signout: {
        gap: 5
    },
});
