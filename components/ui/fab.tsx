import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Button, Icon } from '@ui-kitten/components';

type FABProps = {
    onPress: () => void;
    style?: ViewStyle;
    iconName?: string;
};

const FAB: React.FC<FABProps> = ({ onPress, style, iconName = 'plus-outline' }) => {
    return (
        <Button
            style={[styles.fab, style]}
            status="primary"
            accessoryLeft={<Icon name={iconName} />}
            onPress={onPress}
        />
    );
};

const styles = StyleSheet.create({
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        borderRadius: 28,
        width: 56,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 6, // Android shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 }, // iOS shadow
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
});

export default FAB;
