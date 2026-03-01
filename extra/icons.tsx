import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';

export const EyeIcon = (props: any) => (
    <MaterialCommunityIcons name="eye" size={24} {...props} />
);

export const EyeOffIcon = (props: any) => (
    <MaterialCommunityIcons name="eye-off" size={24} {...props} />
);

export const LockIcon = (props: any) => (
    <Ionicons name="lock-closed-outline" size={24} {...props} />
);


export const PersonIcon = (props: any) => (
    <Ionicons name="person-outline" size={24} {...props} />
);

export const ForwardIcon = (props: any) => (
    <Ionicons name="chevron-forward" size={24} {...props} />
);

export const SettingIcon = (props: any) => (
    <Ionicons name="settings-outline" size={24} {...props} />
);

export const AnalyticIcon = (props: any) => (
    <Feather name="trending-up" size={24} {...props} />
);

export const PrivacyIcon = (props: any) => (
    <Ionicons name="shield-outline" size={24} {...props} />
);

export const AboutUsIcon = (props: any) => (
    <Ionicons name="happy-outline" size={24} {...props} />
);

export const HelpIcon = (props: any) => (
    <Ionicons name="help-circle-outline" size={24} {...props} />
);

export const PhoneIcon = (props: any) => (
    <Ionicons name="call-outline" size={24} {...props} />
);

export const EmailIcon = (props: any) => (
    <Ionicons name="mail-outline" size={24} {...props} />
);

export const ChatIcon = (props: any) => (
    <Ionicons name="chatbubble-ellipses-outline" size={24} {...props} />
);

export const AwardIcon = (props: any) => (
    <Ionicons name="ribbon-outline" size={24} {...props} />
);

export const GlobeIcon = (props: any) => (
    <Ionicons name="globe-outline" size={24} {...props} />
);

export const HeartIcon = (props: any) => (
    <Ionicons name="heart-outline" size={24} {...props} />
);

export const TeamIcon = (props: any) => (
    <Ionicons name="people-outline" size={24} {...props} />
);

export const SignOutIcon = (props: any) => (
    <Ionicons name="power-outline" size={24} {...props} />
);

export const PlusIcon = (props: any) => (
    <Ionicons name="add-outline" size={24} {...props} />
);

export const EditIcon = (props: any) => (
    <Ionicons name="pencil-outline" size={24} {...props} />
);

export const UploadIcon = (props: any) => (
    <Ionicons name="cloud-upload-outline" size={24} {...props} />
);

export const SearchIcon = (props: any) => (
    <Ionicons name="search-outline" size={24} {...props} />
);

export const RightArrowIcon = (props: any) => (
    <Ionicons name="chevron-forward-outline" size={24} {...props} />
);

export const MapPinIcon = (props: any) => (
    <Ionicons name="location-outline" size={24} {...props} />
);

export const PinIcon = (props: any) => (
    <Ionicons name="pin-outline" size={24} {...props} />
);

export const LoadingIndicator = (props: any) => (
    <View style={[props.style, styles.indicator]}>
        <ActivityIndicator size="small" />
    </View>
);

const styles = StyleSheet.create({
    indicator: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
