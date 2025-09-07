import React from 'react';
import { ImageProps, ImageStyle, StyleSheet, View } from 'react-native';
import { Icon, IconElement, Spinner } from '@ui-kitten/components';

export const EyeIcon = (style: any) => (
    <Icon {...style} name='eye' />
);

export const EyeOffIcon = (style: any) => (
    <Icon {...style} name='eye-off' />
);

export const PersonIcon = (style: any) => (
    <Icon {...style} name='person' />
);

export const ForwardIcon = (props: any) => (
    <Icon
        {...props}
        name='arrow-ios-forward'
    />
);

export const SettingIcon = (props: any) => (
    <Icon
        {...props}
        name='settings-outline'
    />
);


export const AnalyticIcon = (props: any) => (
    <Icon
        {...props}
        name='trending-up-outline'
    />
);

export const PrivacyIcon = (props: any) => (
    <Icon
        {...props}
        name='shield-outline'
    />
);

export const AboutUsIcon = (props: any) => (
    <Icon
        {...props}
        name='smiling-face-outline'
    />
);

export const HelpIcon = (props: any) => (
    <Icon
        {...props}
        name='question-mark-circle-outline'
    />
);

export const PhoneIcon = (props: any) => (
    <Icon
        {...props}
        name='phone-outline'
    />
);

export const EmailIcon = (props: any) => (
    <Icon
        {...props}
        name='email-outline'
    />
);

export const ChatIcon = (props: any) => (
    <Icon
        {...props}
        name='message-circle-outline'
    />
);

export const AwardIcon = (props: any) => (
    <Icon
        {...props}
        name='award-outline'
    />
);
export const GlobeIcon = (props: any) => (
    <Icon
        {...props}
        name='globe-2-outline'
    />
);
export const HeartIcon = (props: any) => (
    <Icon
        {...props}
        name='heart-outline'
    />
);
export const TeamIcon = (props: any) => (
    <Icon
        {...props}
        name='people-outline'
    />
);


export const SignOutIcon = (props: any) => (
    <Icon
        {...props}
        name='power-outline'
    />
);

export const PlusIcon = (props: any) => (
    <Icon
        {...props}
        name='plus-outline'
    />
);

export const EditIcon = (props: any) => (
    <Icon
        {...props}
        name="edit-outline"
    />
);

export const UploadIcon = (props: any) => (
    <Icon
        {...props}
        name='cloud-upload-outline'
    />
);


export const SearchIcon = (props: any) => (
    <Icon
        {...props}
        name='search-outline'
    />
);

export const RightArrowIcon = (props: any) => (
    <Icon
        {...props}
        name='chevron-right-outline'
    />
);

export const MapPinIcon = (props: any) => (
    <Icon
        {...props}
        name='map-outline'
    />
);

export const PinIcon = (props: any) => (
    <Icon
        {...props}
        name="pin-outline"
    />
);


export const LoadingIndicator = (props: any): React.ReactElement => (
    <View style={[props.style, styles.indicator]}>
        <Spinner size='small' />
    </View>
);


const styles = StyleSheet.create({

    indicator: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});