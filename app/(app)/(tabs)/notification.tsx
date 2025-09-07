import { Header } from '@/components/ui/header';
import { StyleService, useTheme, useStyleSheet } from '@ui-kitten/components';
import { View, Text, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Notification() {
    const styles = useStyleSheet(themedStyles);
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top }]}>
            <Header
                title='Notifications'
                isBack={false}
            />
            <Text style={styles.text}>Notification Screen</Text>
        </View>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        backgroundColor: 'background-basic-color-1',
    },
    text: {
        color: "text-basic-color"
    }
});
