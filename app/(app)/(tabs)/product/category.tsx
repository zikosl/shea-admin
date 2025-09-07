import { categoryController } from '@/controller/category';
import { StyleService, Text, useStyleSheet, Input, ListItem } from '@ui-kitten/components';
import { View, Platform, StatusBar, Pressable } from 'react-native';
import { use$ } from '@legendapp/state/react';
import React, { useEffect, useState } from 'react';
import { RightArrowIcon, SearchIcon } from '@/extra/icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlashList } from "@shopify/flash-list";
import { RefreshControl } from 'react-native-gesture-handler';
import { productTypeController } from '@/controller/product-type';
import { useRouter } from 'expo-router';
import { Header } from '@/components/ui/header';

export default function ProductType() {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();

    const productTypes = use$(() => productTypeController.get());
    const loading = use$(() => productTypeController.loading.get());
    const currentCategory = use$(() => categoryController.currentCategory.get());
    const [value, setValue] = React.useState('');
    const router = useRouter();

    const onRefresh = async () => {
        productTypeController.list(parseInt(currentCategory?.id ?? ""));
    };
    useEffect(() => {
        onRefresh();
    }, [currentCategory?.id]);
    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}>
            <Header title={currentCategory?.name ?? ""} />
            <View style={{ flex: 1 }}>
                {/* <Text category="h4" style={{ paddingLeft: 4 }}>{currentCategory?.name}</Text> */}
                <FlashList
                    data={productTypes}
                    renderItem={({ item }) => <ListItem
                        title={item.name}
                        onPress={() => {
                            productTypeController.setCurrentProductType(item);
                            router.push('/product/products');
                        }}
                        accessoryRight={(props) => <View style={styles.row}
                        >
                            <Text style={styles.badge}>{item.products.totalProducts}</Text>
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
