import { StyleService, Text, useStyleSheet, Input, ListItem } from '@ui-kitten/components';
import { View, Platform, StatusBar } from 'react-native';
import { use$ } from '@legendapp/state/react';
import React, { useEffect } from 'react';
import { RightArrowIcon, SearchIcon } from '@/extra/icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlashList } from "@shopify/flash-list";
import { RefreshControl } from 'react-native-gesture-handler';
import { productTypeController } from '@/controller/product-type';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { productController } from '@/controller/product';
import Card from './_components/card';
import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import image from "@/assets/images/empty.png"

export default function Product() {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();

    const products = use$(() => productController.products.get());
    const loading = use$(() => productTypeController.loading.get());
    const currentProductType = use$(() => productTypeController.currentProductType.get());
    const [value, setValue] = React.useState('');
    const [page, setPage] = React.useState(1);
    const [hasMore, setHasMore] = React.useState(true);
    const [isLoadingMore, setIsLoadingMore] = React.useState(false);
    const router = useRouter();
    const PAGE_SIZE = 20; // Adjust this based on your API's limit

    const loadProducts = async (newPage: number, searchValue = value) => {
        if (newPage === 1) {
            // Initial load or refresh
            await productController.listById(parseInt(currentProductType?.id ?? ""), {
                page: newPage,
                limit: PAGE_SIZE,
                search: searchValue
            });
            setPage(newPage);
            setHasMore(true);
        } else {
            // Load more
            if (!hasMore || isLoadingMore) return;
            setIsLoadingMore(true);
            try {
                const newProducts = await productController.listById(parseInt(currentProductType?.id ?? ""), {
                    page: newPage,
                    limit: PAGE_SIZE,
                    search: searchValue
                });
                if (newProducts.length < PAGE_SIZE) {
                    setHasMore(false);
                }
                setPage(newPage);
            } finally {
                setIsLoadingMore(false);
            }
        }
    };
    const onRefresh = async () => {
        await loadProducts(1);
    };

    const handleLoadMore = () => {
        if (hasMore && !isLoadingMore) {
            loadProducts(page + 1);
        }
    };

    const handleSearch = (nextValue: string) => {
        setValue(nextValue);
        // Reset pagination when searching
        loadProducts(1, nextValue);
    };

    useEffect(() => {
        loadProducts(1);
    }, [currentProductType?.id]);
    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}>
            <Header title={currentProductType?.name ?? ""} />
            <View style={{ flex: 1 }}>
                {
                    products.length == 0 ?
                        <Image source={image} style={styles.image} /> : <FlashList
                            data={products}
                            keyExtractor={(itm, idx) => idx.toString()}
                            renderItem={({ item }) => {
                                return <Card isAdmin item={item} />
                            }}
                            refreshControl={
                                <RefreshControl
                                    refreshing={loading}
                                    onRefresh={onRefresh}
                                />
                            }
                            estimatedItemSize={200}
                            onEndReached={handleLoadMore}
                            onEndReachedThreshold={0.5}
                            numColumns={2}
                            ListFooterComponent={() => {
                                if (!isLoadingMore) return null;
                                return (
                                    <View style={{ paddingVertical: 20 }}>
                                        <Text style={{ textAlign: 'center' }}>Loading more...</Text>
                                    </View>
                                );
                            }}
                        />
                }

            </View>
            <FAB onPress={() => router.navigate("./add")} />
        </View>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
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
    },
    image: {
        width: "100%",
        height: "100%",
        contentFit: "contain",
    }
});