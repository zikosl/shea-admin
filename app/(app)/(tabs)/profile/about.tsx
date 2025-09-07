import { StyleService, useStyleSheet, Layout, Text, Button } from '@ui-kitten/components';
import { ScrollView, View, Platform, StatusBar, Image, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Header } from '@/components/ui/header';
import { TeamIcon, HeartIcon, GlobeIcon, AwardIcon } from '@/extra/icons';

export default function AboutUsScreen() {
    const styles = useStyleSheet<any>(themedStyles);
    const insets = useSafeAreaInsets();

    const features = [
        {
            icon: <TeamIcon style={styles.featureIcon} fill={styles.featureIcon.tintColor} />,
            title: 'Our Team',
            description: '50+ passionate professionals dedicated to excellence'
        },
        {
            icon: <GlobeIcon style={styles.featureIcon} fill={styles.featureIcon.tintColor} />,
            title: 'Global Reach',
            description: 'Serving users in 100+ countries worldwide'
        },
        {
            icon: <AwardIcon style={styles.featureIcon} fill={styles.featureIcon.tintColor} />,
            title: 'Awards',
            description: 'Recipient of multiple industry innovation awards'
        },
        {
            icon: <HeartIcon style={styles.featureIcon} fill={styles.featureIcon.tintColor} />,
            title: 'Mission',
            description: 'Making technology accessible to everyone'
        }
    ];

    return (
        <Layout style={styles.container} level='1'>
            <View style={{
                backgroundColor: styles.container.backgroundColor,
                paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : insets.top
            }}>
                <Header
                    title='About Us'
                />
            </View>

            <ScrollView contentContainerStyle={styles.contentContainer}>
                <View style={styles.headerContainer}>
                    <Image
                        source={{ uri: 'https://placehold.co/600x400/e4e9f2/0066ff?text=Our+Company' }}
                        style={styles.headerImage}
                    />
                    <Text category='h5' style={styles.title}>Building the Future, Today</Text>
                    <Text style={styles.tagline}>Innovative solutions for a connected world</Text>
                </View>

                <Text style={styles.sectionTitle}>Our Story</Text>
                <Text style={styles.paragraph}>
                    Founded in 2025, our company began with a simple mission: to create technology that
                    simplifies life and empowers people. What started as a small team in a garage has grown
                    into an international company serving millions of users worldwide.
                </Text>
                <Text style={styles.paragraph}>
                    We believe in creating products that are not only powerful but also intuitive and
                    accessible to everyone. Our commitment to quality and user experience has been the
                    driving force behind everything we do.
                </Text>

                <Text style={styles.sectionTitle}>By The Numbers</Text>
                <View style={styles.featuresContainer}>
                    {features.map((feature, index) => (
                        <View key={index} style={styles.featureCard}>
                            {feature.icon}
                            <Text style={styles.featureTitle}>{feature.title}</Text>
                            <Text style={styles.featureDescription}>{feature.description}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Our Values</Text>
                <View style={styles.valuesContainer}>
                    <View style={styles.valueItem}>
                        <Text style={styles.valueTitle}>Innovation</Text>
                        <Text style={styles.valueText}>Pushing boundaries to create breakthrough solutions</Text>
                    </View>
                    <View style={styles.valueItem}>
                        <Text style={styles.valueTitle}>Integrity</Text>
                        <Text style={styles.valueText}>Doing the right thing, always</Text>
                    </View>
                    <View style={styles.valueItem}>
                        <Text style={styles.valueTitle}>Community</Text>
                        <Text style={styles.valueText}>Building together with our users</Text>
                    </View>
                    <View style={styles.valueItem}>
                        <Text style={styles.valueTitle}>Sustainability</Text>
                        <Text style={styles.valueText}>Committing to a better future for all</Text>
                    </View>
                </View>

                <Button
                    style={styles.button}
                    appearance='filled'
                    status='primary'
                    onPress={() => Linking.openURL('https://glowy.com')}
                >
                    Visit Our Website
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
    headerContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    headerImage: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 16,
        backgroundColor: 'color-basic-300',
    },
    title: {
        fontWeight: 'bold',
        color: 'text-basic-color',
        textAlign: 'center',
    },
    tagline: {
        marginTop: 4,
        color: 'text-hint-color',
        textAlign: 'center',
    },
    sectionTitle: {
        marginTop: 24,
        marginBottom: 16,
        fontWeight: 'bold',
        color: 'text-basic-color',
    },
    paragraph: {
        marginBottom: 16,
        lineHeight: 22,
        color: 'text-basic-color',
    },
    featuresContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    featureCard: {
        width: '48%',
        padding: 16,
        marginBottom: 16,
        borderRadius: 12,
        backgroundColor: 'background-basic-color-2',
        alignItems: 'center',
    },
    featureIcon: {
        width: 32,
        height: 32,
        marginBottom: 8,
        tintColor: 'color-primary-500',
    },
    featureTitle: {
        fontWeight: 'bold',
        marginBottom: 4,
        textAlign: 'center',
        color: 'text-basic-color',
    },
    featureDescription: {
        textAlign: 'center',
        fontSize: 12,
        color: 'text-basic-color',
    },
    valuesContainer: {
        marginBottom: 24,
        borderRadius: 12,
        backgroundColor: 'background-basic-color-2',
        overflow: 'hidden',
    },
    valueItem: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'border-basic-color-4',
    },
    valueTitle: {
        fontWeight: 'bold',
        marginBottom: 4,
        color: 'text-basic-color',
    },
    valueText: {
        color: 'text-basic-color',
    },
    button: {
        marginTop: 16,
        borderRadius: 12,
    }
});