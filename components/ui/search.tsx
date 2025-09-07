import React, { useState } from 'react';
import {
    TopNavigation,
    TopNavigationAction,
    Icon,
    Input,
    useTheme,
    Text
} from '@ui-kitten/components';
import { View, TouchableWithoutFeedback, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const Search = ({ title }: { title: string }) => {
    const navigation = useNavigation();
    const theme = useTheme();
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    // Icons
    const BackIcon = (props: any) => <Icon {...props} name='arrow-back' />;
    const SearchIcon = (props: any) => <Icon {...props} name='search' />;
    const CloseIcon = (props: any) => <Icon {...props} name='close' />;

    const toggleSearch = () => setIsSearching(!isSearching);

    const clearSearch = () => setSearchQuery('');

    const handleBack = () => {
        if (isSearching) {
            setIsSearching(false);
            clearSearch();
        } else {
            navigation.goBack();
        }
    };

    const handleSearch = () => {
        // Your search logic here
    };

    // Left accessory: Back/Cancel button
    const renderLeftAccessory = () => (
        <TopNavigationAction
            icon={isSearching ? CloseIcon : BackIcon}
            onPress={handleBack}
        />
    );

    // Right accessory: Search button
    const renderRightAccessory = () => (
        <TopNavigationAction
            icon={SearchIcon}
            onPress={toggleSearch}
        />
    );

    // Fixed search input component
    const renderSearchInput = () => (
        <View style={styles.searchContainer}>
            <Input
                autoFocus
                placeholder='Search...'
                value={searchQuery}
                onChangeText={setSearchQuery}
                onSubmitEditing={handleSearch}
                accessoryRight={searchQuery ?
                    (props) => (
                        <TouchableWithoutFeedback onPress={clearSearch}>
                            <Icon
                                {...props}
                                name='close'
                                style={[props.style, styles.closeIcon]}
                            />
                        </TouchableWithoutFeedback>
                    ) : undefined}
                style={styles.searchInput}
                textStyle={styles.searchText}
            />
        </View>
    );

    return (
        <TopNavigation
            title={() => (
                isSearching ? renderSearchInput() :
                    <Text category='h6'>{title}</Text>
            )}
            alignment='center'
            accessoryLeft={renderLeftAccessory}
            accessoryRight={isSearching ? undefined : renderRightAccessory}
            style={{
                backgroundColor: theme['background-basic-color-1'],
                borderBottomWidth: 1,
                borderBottomColor: theme['border-basic-color-4'],
                paddingHorizontal: 8,
            }}
        />
    );
};

const styles = StyleSheet.create({
    searchContainer: {
        flex: 1,
        marginHorizontal: 8,
        maxWidth: '100%',
    },
    searchInput: {
        flex: 1,
        backgroundColor: "transparent",
        borderWidth: 0,
        paddingHorizontal: 0,
        marginTop: 6
    },
    searchText: {
        paddingVertical: 0,
    },
    closeIcon: {
        width: 20,
        height: 20,
        marginRight: 4,
    }
});