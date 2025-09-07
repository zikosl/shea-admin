import { StyleService, useStyleSheet, Layout, Text } from '@ui-kitten/components';
import { ScrollView, View, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '@/components/ui/header';

export default function PrivacyPolicyScreen() {
    const styles = useStyleSheet<any>(themedStyles);
    const insets = useSafeAreaInsets();

    return (
        <Layout style={styles.container} level='1'>
            <View style={{
                backgroundColor: styles.container.backgroundColor,
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top
            }}>
                <Header
                    title='Privacy Policy'
                />
            </View>

            <ScrollView contentContainerStyle={styles.contentContainer}>
                <Text category='h5' style={styles.title}>Our Commitment to Your Privacy</Text>

                <Text style={styles.sectionTitle}>Information We Collect</Text>
                <Text style={styles.paragraph}>
                    We collect information to provide better services to all our users. This includes:
                </Text>
                <Text style={styles.listItem}>• Account information (name, email address)</Text>
                <Text style={styles.listItem}>• Location data when you use our services</Text>
                <Text style={styles.listItem}>• Usage data and preferences</Text>

                <Text style={styles.sectionTitle}>How We Use Information</Text>
                <Text style={styles.paragraph}>
                    We use the information we collect to deliver, maintain, and improve our services.
                    We also use this information to offer you tailored content.
                </Text>

                <Text style={styles.sectionTitle}>Information Sharing</Text>
                <Text style={styles.paragraph}>
                    We do not share personal information with companies, organizations, or individuals
                    outside of our company except in the following cases:
                </Text>
                <Text style={styles.listItem}>• With your consent</Text>
                <Text style={styles.listItem}>• For legal reasons</Text>
                <Text style={styles.listItem}>• With domain administrators</Text>

                <Text style={styles.sectionTitle}>Security</Text>
                <Text style={styles.paragraph}>
                    We work hard to protect our users from unauthorized access to or unauthorized alteration,
                    disclosure, or destruction of information we hold.
                </Text>

                <Text style={styles.sectionTitle}>Changes</Text>
                <Text style={styles.paragraph}>
                    Our Privacy Policy may change from time to time. We will post any privacy policy changes
                    on this page and, if the changes are significant, we will provide a more prominent notice.
                </Text>

                <Text style={styles.contactText}>
                    Last updated: June 14, 2025
                </Text>
            </ScrollView>
        </Layout>
    );
}

const themedStyles = StyleService.create({
    container: {
        flex: 1,
        backgroundColor: 'background-basic-color-1',
    },
    contentContainer: {
        padding: 24,
        paddingBottom: 40,
    },
    title: {
        marginBottom: 24,
        fontWeight: 'bold',
        color: 'text-basic-color',
    },
    sectionTitle: {
        marginTop: 16,
        marginBottom: 8,
        fontWeight: 'bold',
        color: 'text-basic-color',
    },
    paragraph: {
        marginBottom: 16,
        lineHeight: 22,
        color: 'text-basic-color',
    },
    listItem: {
        marginLeft: 16,
        marginBottom: 8,
        color: 'text-basic-color',
    },
    contactText: {
        marginTop: 24,
        fontStyle: 'italic',
        color: 'text-hint-color',
        textAlign: 'center',
    }
});