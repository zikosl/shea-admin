import Gallery from '@/components/ui/gallery';
import { Header } from '@/components/ui/header';
import { useVariant } from '@/hooks/use-variant';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useTheme } from 'react-native-paper';
import { InfoCard } from '../../_components/info-card';
import { SectionHeader } from '../../_components/section-header';


const VariantDetailStatic: React.FC = ({ }) => {
    const { currentVariant: variant } = useVariant();
    const theme = useTheme()
    if (!variant)
        return;
    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={{ paddingBottom: 30 }} stickyHeaderIndices={[0]}>
            <Header title={variant.name} isBack={true} />
            {/* Images */}
            <Gallery onEdit={() => router.navigate("./edit-image")} images={variant.images} initialIndex={0} />

            {/* Info */}
            <SectionHeader title="Variant Details" actionLabel="Edit" onAction={() => router.navigate("./edit-variant")} />
            <InfoCard name={variant.name} description={variant.sku} chips={variant.values.map(v => v.value.value)} />

            {/* Variants */}
        </ScrollView>

    );
};

export default VariantDetailStatic;

const styles = StyleSheet.create({
    container: { flex: 1 },
});
