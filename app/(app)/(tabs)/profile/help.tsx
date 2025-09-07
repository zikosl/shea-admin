import { StyleService, useStyleSheet, Layout, Text, Button } from '@ui-kitten/components';
import { ScrollView, View, Platform, StatusBar, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '@/components/ui/header';
import { HelpIcon, EmailIcon, ChatIcon, PhoneIcon } from '@/extra/icons';

export default function HelpScreen() {
    const styles = useStyleSheet<any>(themedStyles);
    const insets = useSafeAreaInsets();

    const contactMethods = [
        {
            icon: <EmailIcon style={styles.icon} fill={styles.icon.tintColor} />,
            title: 'Email Support',
            description: 'Get help via email',
            action: () => Linking.openURL('mailto:support@example.com')
        },
        {
            icon: <ChatIcon style={styles.icon} fill={styles.icon.tintColor} />,
            title: 'Live Chat',
            description: 'Chat with our support team',
            action: () => alert('Live chat coming soon!')
        },
        {
            icon: <PhoneIcon style={styles.icon} fill={styles.icon.tintColor} />,
            title: 'Call Us',
            description: '+1 (555) 123-4567',
            action: () => Linking.openURL('tel:+15551234567')
        }
    ];

    const faqs = [
        {
            question: "How do I update my location?",
            answer: "Go to your profile, tap 'Location', and either enter your address or use the current location button."
        },
        {
            question: "How do I reset my password?",
            answer: "On the login screen, tap 'Forgot Password' and follow the instructions sent to your email."
        },
        {
            question: "Is my payment information secure?",
            answer: "Yes, we use bank-level encryption and never store your full payment details on our servers."
        },
        {
            question: "How do I delete my account?",
            answer: "Go to Settings > Account > Delete Account. Note this action is permanent."
        }
    ];

    return (
        <Layout style={styles.container} level='1'>
            <View style={{
                backgroundColor: styles.container.backgroundColor,
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top
            }}>
                <Header
                    title='Help Center'
                />
            </View>

            <ScrollView contentContainerStyle={styles.contentContainer}>
                <Text category='h5' style={styles.title}>How can we help you?</Text>

                <View style={styles.contactContainer}>
                    {contactMethods.map((method, index) => (
                        <Button
                            key={index}
                            style={styles.contactButton}
                            appearance='ghost'
                            status='basic'
                            accessoryLeft={() => method.icon}
                            onPress={method.action}
                        >
                            {evaProps => (
                                <View style={styles.contactTextContainer}>
                                    <Text {...evaProps} style={styles.contactTitle}>{method.title}</Text>
                                    <Text appearance='hint' style={styles.contactDescription}>{method.description}</Text>
                                </View>
                            )}
                        </Button>
                    ))}
                </View>

                <Text category='h6' style={styles.sectionTitle}>Frequently Asked Questions</Text>

                {faqs.map((faq, index) => (
                    <View key={index} style={styles.faqItem}>
                        <Text style={styles.faqQuestion}>{faq.question}</Text>
                        <Text style={styles.faqAnswer}>{faq.answer}</Text>
                    </View>
                ))}

                <Button
                    style={styles.moreButton}
                    appearance='outline'
                    status='primary'
                    accessoryRight={HelpIcon}
                >
                    View More Questions
                </Button>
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
        marginTop: 24,
        marginBottom: 16,
        fontWeight: 'bold',
        color: 'text-basic-color',
    },
    contactContainer: {
        marginBottom: 8,
        borderRadius: 12,
        backgroundColor: 'background-basic-color-2',
        overflow: 'hidden',
    },
    contactButton: {
        justifyContent: 'flex-start',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderBottomWidth: 1,
        borderBottomColor: 'border-basic-color-4',
    },
    contactTextContainer: {
        marginLeft: 16,
    },
    contactTitle: {
        fontWeight: 'bold',
        color: 'text-basic-color',
    },
    contactDescription: {
        marginTop: 4,
    },
    icon: {
        width: 24,
        height: 24,
        tintColor: 'color-primary-500',
    },
    faqItem: {
        marginBottom: 24,
        paddingBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'border-basic-color-4',
    },
    faqQuestion: {
        fontWeight: 'bold',
        marginBottom: 8,
        color: 'text-basic-color',
    },
    faqAnswer: {
        lineHeight: 22,
        color: 'text-basic-color',
    },
    moreButton: {
        marginTop: 16,
        borderRadius: 12,
    }
});