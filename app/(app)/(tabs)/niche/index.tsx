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
import { useNiche } from '@/hooks/use-niche';

export default function Niche() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();

    const { listNiches, niches, loading, deleteNiche, setCurrentNiche } = useNiche();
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
            await deleteNiche(Number(selectedId));
        }
        hideDialog();
    };


    const onEdit = (item: Niche) => {
        setCurrentNiche(item)
        router.push("./niche/edit")
    }

    const onRefresh = useCallback(async () => {
        await listNiches();
    }, [listNiches]);

    useEffect(() => {
        onRefresh();
    }, [onRefresh]);

    return (
        <View
            style={{
                flex: 1,
                backgroundColor: theme.colors.background,
                paddingBottom: insets.bottom,
            }}
        >
            <Header title="Niches" isBack={false} >
                <Appbar.Action
                    icon="dots-vertical"
                    color={theme.colors.defaultColor}
                    onPress={() => setEdit(!edit)}
                />
            </Header>

            <FlashList
                data={niches}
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
                                setCurrentNiche(item);
                                router.push('./category');
                            }
                        }}
                        right={() => {
                            if (edit) {
                                return (
                                    <View style={{ flexDirection: "row", gap: "1" }}>
                                        {
                                            item.categories.totalCategories === 0 && <Button textColor={theme.colors.error} onPress={() => showDialog(item.id, item.name)}>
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
                                        {item.categories.totalCategories}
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
                onPress={() => router.push('./niche/add')}
            />
        </View>
    );
}
