import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { ActivityIndicator, Text, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// @ts-ignore
import image from '@/assets/images/empty.png';

import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { useProduct } from '@/hooks/use-product';
import { useProductType } from '@/hooks/use-product-type';
import Card from './_components/card';

export default function Product() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();
    const { products, loading, hasMore, listProductsById } = useProduct()
    const { currentProductType } = useProductType()

    const [value, setValue] = useState('');
    const [page, setPage] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    const PAGE_SIZE = 20; // Adjust this based on your API

    const loadProducts = async (newPage: number, searchValue = value) => {
        if (newPage === 1) {
            // Initial load or refresh
            await listProductsById(parseInt(currentProductType?.id ?? ''), {
                page: newPage,
                limit: PAGE_SIZE,
                search: searchValue,
            });
            setPage(newPage);
        } else {
            // Load more
            if (!hasMore || isLoadingMore) return;
            setIsLoadingMore(true);
            try {
                const newProducts = await listProductsById(
                    parseInt(currentProductType?.id ?? ''),
                    { page: newPage, limit: PAGE_SIZE, search: searchValue }
                );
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
        loadProducts(1, nextValue); // reset pagination when searching
    };

    useEffect(() => {
        loadProducts(1);
    }, [currentProductType?.id]);

    return (
        <View
            style={{
                flex: 1,
                // paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
                backgroundColor: theme.colors.background,
                // paddingHorizontal: 10,
            }}
        >
            <Header title={currentProductType?.name ?? ''} isBack={true} />

            <View style={{ flex: 1 }}>
                {products.length === 0 ? (
                    <ScrollView
                        contentContainerStyle={{
                            flexGrow: 1,
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                        refreshControl={
                            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                        }
                    >
                        <Image
                            source={image}
                            style={{ width: '70%', height: 300 }}
                            contentFit="contain"
                        />
                        <Text
                            style={{
                                marginTop: 16,
                                fontSize: 16,
                                color: theme.colors.onBackground,
                            }}
                        >
                            No products found
                        </Text>
                    </ScrollView>
                ) : (
                    <FlashList
                        data={products}
                        keyExtractor={(_, idx) => idx.toString()}
                        renderItem={({ item }) => <Card isAdmin item={item} />}
                        refreshControl={
                            <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                        }
                        estimatedItemSize={200}
                        onEndReached={handleLoadMore}
                        onEndReachedThreshold={0.5}
                        numColumns={2}
                        ListFooterComponent={() =>
                            isLoadingMore ? (
                                <View style={{ paddingVertical: 20 }}>
                                    <ActivityIndicator animating size="small" />
                                    <Text
                                        style={{
                                            textAlign: 'center',
                                            marginTop: 6,
                                            color: theme.colors.onBackground,
                                        }}
                                    >
                                        Loading more...
                                    </Text>
                                </View>
                            ) : null
                        }
                    />
                )}
            </View>

            <FAB onPress={() => router.navigate('./product/add')} />
        </View>
    );
}
