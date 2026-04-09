import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { Appbar, Badge, Button, List, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmDialog from '@/components/ui/dialog';
import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { RightArrowIcon } from '@/extra/icons';
import { useCategory } from '@/hooks/use-category';
import { useProductType } from '@/hooks/use-product-type';

export default function ProductType() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();

    const { listProductTypes, productTypes, loading, deleteProductType, setCurrentProductType } = useProductType();
    const { currentCategory } = useCategory();
    const [edit, setEdit] = useState(false)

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
            await deleteProductType(Number(selectedId));
        }
        hideDialog();
    };


    const onEdit = (item: ProductType) => {
        setCurrentProductType(item)
        router.push("./product-type/edit")
    }

    const onRefresh = useCallback(async () => {
        if (!currentCategory) return;
        await listProductTypes(Number(currentCategory.id));
    }, [currentCategory, listProductTypes]);

    useEffect(() => {
        onRefresh();
    }, [onRefresh]);

    if (!currentCategory) return null;


    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingBottom: insets.bottom,
            }}
        >
            <Header title={currentCategory.name} isBack={true} >
                <Appbar.Action
                    icon="dots-vertical"
                    color={theme.colors.defaultColor}
                    onPress={() => setEdit(!edit)}
                />
            </Header>

            <FlashList
                data={productTypes}
                estimatedItemSize={200}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                }
                renderItem={({ item }) => (
                    <List.Item
                        title={item.name}
                        description={item.name_ar}
                        style={{ padding: 10 }}
                        onPress={() => {
                            if (!edit) {
                                setCurrentProductType(item);
                                router.push('./product');
                            }
                        }}
                        right={() => {
                            if (edit) {
                                return (
                                    <View style={{ flexDirection: "row", gap: "1" }}>
                                        {
                                            item.products.totalProductTemplates === 0 && <Button textColor={theme.colors.error} onPress={() => showDialog(item.id, item.name)}>
                                                Delete
                                            </Button>
                                        }
                                        <Button textColor={theme.colors.primary} onPress={() => onEdit(item)}>
                                            Edit
                                        </Button>
                                    </View>
                                )
                            }
                            return (
                                <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: "center" }}>
                                    <Badge style={{ flex: 1, alignSelf: "center" }}>
                                        {item.products.totalProductTemplates}
                                    </Badge>
                                    <RightArrowIcon color={theme.colors.onBackground} />
                                </View>
                            )
                        }}
                    />
                )}
                extraData={edit}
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
                onPress={() => router.push('./product-type/add')}
            />
        </View>
    );
}
