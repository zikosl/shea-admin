import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { Avatar, Button, List, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmDialog from '@/components/ui/dialog';
import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { IMAGE_URL } from '@/constants/utile';
import { useBrand } from '@/hooks/use-brand';

export default function Brand() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();

    const { listBrands, brands, loading, deleteBrand, setCurrentBrand } = useBrand();

    const [dialogVisible, setDialogVisible] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [selectedName, setSelectedName] = useState<string>("");


    const showDialog = (id: string, name: string) => {
        setSelectedId(id);
        setSelectedName(name);
        setDialogVisible(true);
    };

    const hideDialog = () => {
        setDialogVisible(false);
        setSelectedId(null);
        setSelectedName("");
    };

    const onDelete = async () => {
        if (selectedId) {
            await deleteBrand(Number(selectedId));
        }
        hideDialog();
    };


    const onEdit = (item: Brand) => {
        setCurrentBrand(item)
        router.push("./brand/edit")
    }

    useEffect(() => {
        listBrands();
    }, []);

    const onRefresh = async () => {
        listBrands();
    };

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingBottom: insets.bottom,
            }}
        >
            <Header title="Brands" isBack={false} />

            <FlashList
                data={brands}
                estimatedItemSize={200}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                }
                renderItem={({ item }) => (
                    <List.Item
                        title={item.name}
                        style={{ padding: 10 }}
                        left={() => {
                            console.log(IMAGE_URL + item.image)
                            return <Avatar.Image
                                size={48}

                                source={{ uri: IMAGE_URL + item.image }}
                                style={{ backgroundColor: "transparent" }}
                            />
                        }}
                        right={() => {
                            return (
                                <View style={{ flexDirection: "row", gap: "1" }}>
                                    {
                                        item.totalProducts == 0 && <Button textColor={theme.colors.error} onPress={() => showDialog(item.id, item.name)}>
                                            Delete
                                        </Button>
                                    }
                                    <Button textColor={theme.colors.primary} onPress={() => onEdit(item)}>
                                        Edit
                                    </Button>
                                </View>
                            )
                        }}
                    />
                )}
            />

            {/* Reusable Confirm Dialog */}
            <ConfirmDialog
                visible={dialogVisible}
                title="Confirm Delete"
                message={`Are you sure you want to delete "${selectedName}"?`}
                onConfirm={onDelete}
                onCancel={hideDialog}
                confirmText="Delete"
                cancelText="Cancel"
            />
            <FAB
                iconName="add"
                onPress={() => router.push('./brand/add')}
            />
        </View>
    );
}
