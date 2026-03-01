import { Stack } from 'expo-router/stack';

export default function Layout() {
    return <Stack screenOptions={{ headerShown: false }} >
        <Stack.Screen name='index' />
        <Stack.Screen name='edit-product'
            options={{ presentation: "modal" }}
        />
        <Stack.Screen name='edit-image'
            options={{ presentation: "modal" }}
        />
    </Stack>;
}