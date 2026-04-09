


import { router } from 'expo-router';
import React from 'react';
import { Appbar, useTheme } from 'react-native-paper';

type HeaderProps = {
    title: string;
};

export const FormHeader = ({ title }: HeaderProps) => {
    const theme = useTheme();
    return (
        <Appbar.Header
            style={{ paddingTop: 0, height: 56 }} // default height is 56
            statusBarHeight={0} // removes extra top padding
        >
            <Appbar.BackAction onPress={() => router.back()} />
            <Appbar.Content title={title} />
        </Appbar.Header>

    );
};
