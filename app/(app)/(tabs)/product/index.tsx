import { categoryController } from '@/controller/category';
import { StyleService, useTheme, useStyleSheet, Input, ListItem } from '@ui-kitten/components';
import { View, Text, Platform, StatusBar, Pressable } from 'react-native';
import { use$ } from '@legendapp/state/react';
import React, { useState } from 'react';
import { RightArrowIcon, SearchIcon } from '@/extra/icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlashList } from "@shopify/flash-list";
import { RefreshControl } from 'react-native-gesture-handler';
import { useNavigation, useRouter } from 'expo-router';
import { Header } from '@/components/ui/header';
import { Search } from '@/components/ui/search';

export default function Category() {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();

    const router = useRouter();
    const categories = use$(() => categoryController.get());
    const loading = use$(() => categoryController.loading.get());
    const [value, setValue] = React.useState('');

    const onRefresh = async () => {
        categoryController.list()
    };

    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}>
            <Header
                title='Categories'
                isBack={false}
            />
            <View style={{ flex: 1 }}>
                <FlashList
                    data={categories}
                    renderItem={({ item }) => <ListItem
                        title={item.name}
                        onPress={() => {
                            categoryController.setCurrentCategory(item)
                            router.push('./product/category');
                        }
                        }
                        accessoryRight={(props) => <View style={styles.row}
                        >
                            <Text style={styles.badge}>{item.productTypes.totalProductTypes}</Text>
                            <RightArrowIcon {...props} />
                        </View>}
                    />}
                    refreshControl={
                        <RefreshControl
                            refreshing={loading}
                            onRefresh={onRefresh}
                        // You can add more props like colors, tintColor, etc.
                        />
                    }
                    estimatedItemSize={200}
                />
            </View>
        </View>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        // justifyContent: 'center',
        // alignItems: 'center',
        paddingHorizontal: 10,
        backgroundColor: 'background-basic-color-1',
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
    },
    badge: {
        backgroundColor: "text-primary-color",
        fontSize: 12,
        color: "white",
        width: 20,
        height: 20,
        borderRadius: 10,
        textAlign: "center",
        justifyContent: "center",
        alignItems: "center"
    },
    text: {
        color: "text-basic-color"
    }
});
