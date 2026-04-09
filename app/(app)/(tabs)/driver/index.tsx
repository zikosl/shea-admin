import { FlashList } from '@shopify/flash-list';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { RefreshControl } from 'react-native-gesture-handler';
import { Button, List, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ConfirmDialog from '@/components/ui/dialog';
import FAB from '@/components/ui/fab';
import { Header } from '@/components/ui/header';
import { useDriver } from '@/hooks/use-driver';

export default function Screen() {
    const insets = useSafeAreaInsets();
    const theme = useTheme();
    const router = useRouter();

    const { listDrivers, setCurrentDriver, drivers, loading, deleteDriver } = useDriver();

    const [dialogVisible, setDialogVisible] = useState(false);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [selectedName, setSelectedName] = useState<string>("");


    const onEdit = (item: Driver) => {
        setCurrentDriver(item)
        router.push("./driver/edit")
    }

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
            await deleteDriver(Number(selectedId));
        }
        hideDialog();
    };

    const onRefresh = useCallback(async () => {
        await listDrivers();
    }, [listDrivers]);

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
            <Header title="Driver" isBack={false} />

            <FlashList
                data={drivers}
                estimatedItemSize={200}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                }
                renderItem={({ item }) => (
                    <List.Item
                        title={item.firstname + " " + item.lastname}
                        description={item.user.email}
                        style={{ padding: 10 }}
                        right={() => {
                            return (
                                <View style={{ flexDirection: "row", gap: "1" }}>
                                    <Button textColor={theme.colors.error} onPress={() => showDialog(item.user.id, item.firstname + " " + item.lastname)}>
                                        Delete
                                    </Button>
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
                onPress={() => router.push('./driver/add')}
            />
        </View>
    );
}
