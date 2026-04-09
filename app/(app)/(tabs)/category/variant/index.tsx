import { FlashList } from '@shopify/flash-list';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { ActivityIndicator, Text, useTheme } from 'react-native-paper';

// @ts-ignore
import image from '@/assets/images/empty.png';

import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { useProduct } from '@/hooks/use-product';
import { useVariant } from '@/hooks/use-variant';
import Card from './_components/card';

export default function Screen() {
    const theme = useTheme();
    const router = useRouter();
    const { variants, loading, hasMore, listVariants } = useVariant()
    const { currentProduct } = useProduct()
    const [page, setPage] = useState(1);
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const productId = currentProduct?.id ? Number(currentProduct.id) : null;

    const PAGE_SIZE = 20; // Adjust this based on your API

    const loadVariants = useCallback(async (newPage: number, searchValue = '') => {
        if (!productId) return;

        if (newPage === 1) {
            await listVariants(productId, {
                page: newPage,
                limit: PAGE_SIZE,
                search: searchValue,
            });
            setPage(newPage);
        } else {
            if (!hasMore || isLoadingMore) return;
            setIsLoadingMore(true);
            try {
                await listVariants(
                    productId,
                    { page: newPage, limit: PAGE_SIZE, search: searchValue }
                );
                setPage(newPage);
            } finally {
                setIsLoadingMore(false);
            }
        }
    }, [hasMore, isLoadingMore, listVariants, productId]);

    const onRefresh = async () => {
        await loadVariants(1);
    };

    const handleLoadMore = () => {
        if (hasMore && !isLoadingMore) {
            loadVariants(page + 1);
        }
    };

    useEffect(() => {
        if (!productId) return;
        loadVariants(1);
    }, [loadVariants, productId]);

    if (!currentProduct || !productId) {
        return null;
    }


    return (
        <View
            style={{
                flex: 1,
                // paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top,
                backgroundColor: theme.colors.background,
                // paddingHorizontal: 10,
            }}
        >
            <Header title={currentProduct.name} isBack={true} />

            <View style={{ flex: 1 }}>
                {variants.length === 0 ? (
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
                            No variants found
                        </Text>
                    </ScrollView>
                ) : (
                    <FlashList
                        data={variants}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({ item }) => <Card isAdmin item={item} name={currentProduct.name} />}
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

            <FAB badge={currentProduct.variants.length} onPress={() => router.navigate('./variant/add')} />
        </View>
    );
}
