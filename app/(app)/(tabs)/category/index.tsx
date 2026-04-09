import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { Appbar, Avatar, Badge, Button, List, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmDialog from '@/components/ui/dialog';
import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { IMAGE_URL } from '@/constants/utile';
import { RightArrowIcon } from '@/extra/icons';
import { useCategory } from '@/hooks/use-category';
import { useNiche } from '@/hooks/use-niche';

export default function Category() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();

    const { currentNiche } = useNiche()
    const { listCategories, categories, loading, deleteCategory, setCurrentCategory } = useCategory();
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
            await deleteCategory(Number(selectedId));
        }
        hideDialog();
    };


    const onEdit = (item: Category) => {
        setCurrentCategory(item)
        router.push("./category/edit")
    }

    const onRefresh = useCallback(async () => {
        if (!currentNiche) return;
        await listCategories(currentNiche.id);
    }, [currentNiche, listCategories]);

    useEffect(() => {
        onRefresh();
    }, [onRefresh]);

    if (!currentNiche) return null;

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingBottom: insets.bottom,
            }}
        >
            <Header title={currentNiche.name} isBack={true} onPress={() => router.replace("./niche")}>
                <Appbar.Action
                    icon="dots-vertical"
                    color={theme.colors.defaultColor}
                    onPress={() => setEdit(!edit)}
                />
            </Header>

            <FlashList
                data={categories}
                estimatedItemSize={200}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                }
                renderItem={({ item }) => (
                    <List.Item
                        title={item.name}
                        description={item.name_ar}
                        style={{ padding: 10 }}
                        left={() => (
                            <Avatar.Image
                                size={48}
                                source={{ uri: IMAGE_URL + item.image }}
                                style={{ backgroundColor: theme.colors.onBackground }}
                            />
                        )}
                        onPress={() => {
                            if (!edit) {
                                setCurrentCategory(item);
                                router.push('./category/product-type');
                            }
                        }}
                        right={() => {
                            if (edit) {
                                return (
                                    <View style={{ flexDirection: "row", gap: "1" }}>
                                        {
                                            item.productTypes.totalProductTypes === 0 && <Button textColor={theme.colors.error} onPress={() => showDialog(item.id, item.name)}>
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
                                        {item.productTypes.totalProductTypes}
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
                onPress={() => router.push('./category/add')}
            />
        </View>
    );
}
