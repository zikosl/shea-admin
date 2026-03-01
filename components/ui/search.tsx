import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Appbar, TextInput, useTheme } from 'react-native-paper';

export const Search = ({ title }: { title: string }) => {
    const navigation = useNavigation();
    const theme = useTheme();
    const [isSearching, setIsSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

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
        // 🔍 your search logic
    };

    return (
        <Appbar.Header
            style={{
                backgroundColor: theme.colors.background,
                borderBottomWidth: StyleSheet.hairlineWidth,
                borderBottomColor: theme.colors.outlineVariant,
            }}
        >
            {/** Left: Back or Cancel */}
            <Appbar.BackAction onPress={handleBack} />

            {isSearching ? (
                <View style={styles.searchContainer}>
                    <TextInput
                        mode="outlined"
                        placeholder="Search..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        onSubmitEditing={handleSearch}
                        style={styles.searchInput}
                        right={
                            searchQuery ? (
                                <TextInput.Icon icon="close" onPress={clearSearch} />
                            ) : null
                        }
                    />
                </View>
            ) : (
                <Appbar.Content title={title} />
            )}

            {!isSearching && (
                <Appbar.Action icon="magnify" onPress={toggleSearch} />
            )}
        </Appbar.Header>
    );
};

const styles = StyleSheet.create({
    searchContainer: {
        flex: 1,
        marginHorizontal: 8,
    },
    searchInput: {
        flex: 1,
        height: 40,
    },
});
