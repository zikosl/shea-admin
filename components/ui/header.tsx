import React from 'react';
import { TopNavigation, TopNavigationAction, Icon, Text, useTheme } from '@ui-kitten/components';
import { useNavigation } from '@react-navigation/native';

const BackIcon = (props: any) => (
    <Icon {...props} name='arrow-back' />
);

export const Header = ({ title, isBack = true, onPress }: { title: string, isBack?: boolean, onPress?: () => void }) => {
    const navigation = useNavigation();
    const theme = useTheme();

    const renderBackAction = () => (
        <TopNavigationAction
            icon={BackIcon}
            onPress={() => onPress ? onPress() : navigation.goBack()}
        />
    );

    return (
        <TopNavigation
            title={() => <Text category='h6'>{title}</Text>}
            alignment='center'
            accessoryLeft={isBack ? renderBackAction : undefined}
            style={{
                backgroundColor: theme['background-basic-color-1'],
                borderBottomWidth: 1,
                borderBottomColor: theme['border-basic-color-4'],
                paddingHorizontal: 8,
            }}
        />
    );
};