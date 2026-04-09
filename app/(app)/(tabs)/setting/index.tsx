import { Header } from '@/components/ui/header';
import { useSetting } from '@/hooks/use-setting';
import { useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import { Appbar, Divider, List, Surface, useTheme } from 'react-native-paper';

export default function SettingsHomeScreen() {
    const theme = useTheme();
    const navigation = useNavigation();
    const { listSchedules, listPricing } = useSetting()
    useEffect(() => {
        listPricing()
        listSchedules()
    }, [listPricing, listSchedules])
    return (
        <Surface style={{ flex: 1 }}>
            <Header title="Setting" isBack={false} >
                <Appbar.Action
                    icon="dots-vertical"
                    color={theme.colors.primary}
                />
            </Header>
            <List.Section>
                <List.Subheader>Configuration</List.Subheader>

                <List.Item
                    title="Delivery Schedules"
                    description="Manage available delivery times"
                    left={props => <List.Icon {...props} icon="clock-outline" />}
                    right={props => <List.Icon {...props} icon="chevron-right" />}
                    onPress={() => navigation.navigate('time')}
                />

                <Divider />

                <List.Item
                    title="Pricing"
                    description="Delivery fees & taxes"
                    left={props => <List.Icon {...props} icon="currency-usd" />}
                    right={props => <List.Icon {...props} icon="chevron-right" />}
                    onPress={() => navigation.navigate('price')}
                />
            </List.Section>
        </Surface>
    )
}
