import {
    Tabs, TabList, TabTrigger, TabSlot
} from 'expo-router/ui';
import { BottomNavigation, BottomNavigationTab, Icon } from '@ui-kitten/components';
import React, { useEffect } from 'react';
import { Routes } from '@/constants/routes';
import { useRouter } from 'expo-router';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { brandController } from '@/controller/brand';
import { productController } from '@/controller/product';
import { categoryController } from '@/controller/category';

export default function TabLayout() {
    const insets = useSafeAreaInsets();
    const [selectedIndex, setSelectedIndex] = React.useState(2);
    const router = useRouter();

    useEffect(() => {
        productController.list("", 1, 10);
        brandController.list();
        categoryController.list();
    }, [])


    return (
        <SafeAreaProvider>
            <Tabs >
                <TabSlot />
                <TabList asChild>
                    {/* Render a custom TabList */}
                    <BottomNavigation
                        selectedIndex={selectedIndex}
                        style={{ paddingBottom: insets.bottom }} // ← Add this
                        onSelect={index => {
                            setSelectedIndex(index)
                            router.navigate(Routes[index].href)
                        }}
                    >
                        {
                            Routes.map((v, i) => <TabTrigger key={i} name={v.name} href={v.href} asChild>
                                <BottomNavigationTab title={v.title} icon={<Icon name={v.icon} />} />
                            </TabTrigger>
                            )
                        }

                    </BottomNavigation>
                </TabList>
            </Tabs>
        </SafeAreaProvider>
    );
}

