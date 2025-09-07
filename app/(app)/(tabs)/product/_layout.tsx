import { Stack } from 'expo-router/stack';

export default function Layout() {
    return <Stack screenOptions={{ headerShown: false, animation: "slide_from_right" }} >
        <Stack.Screen name='index' />
        <Stack.Screen name='add' options={{
            presentation: 'modal',
        }} />
        <Stack.Screen name='category' />
        <Stack.Screen name='products' />
    </Stack>;
}