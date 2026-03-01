import FAB from '@/components/ui/fab';
import Gallery from '@/components/ui/gallery';
import { Header } from '@/components/ui/header';
import { useProduct } from '@/hooks/use-product';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useTheme } from 'react-native-paper';
import { InfoCard } from '../../_components/info-card';
import { SectionHeader } from '../../_components/section-header';
import { AttributeList } from '../_components/variant-list';


const ProductDetailStatic: React.FC = ({ }) => {
    const { currentProduct: product } = useProduct();
    const theme = useTheme()
    const onVariants = () => {
        router.push("../../variant")
    }
    const onEdit = () => {

    }
    const onEditImages = () => {

    }
    const onEditVariant = () => {

    }
    const onAddVariant = () => {
        router.push('../../variant/add')
    }

    if (!product)
        return;
    return (
        <>
            <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]} contentContainerStyle={{ paddingBottom: 30 }} stickyHeaderIndices={[0]}>
                <Header title={product.name} isBack={true} />
                {/* Images */}
                <Gallery onEdit={() => router.navigate("./edit-image")} images={product.images} initialIndex={0} />

                {/* Info */}
                <SectionHeader title="Product Details" actionLabel="Edit" onAction={() => router.navigate("./edit-product")} />
                <InfoCard name={product.name} description={product.description} />

                {/* Variants */}
                <SectionHeader title="Variants" actionLabel="Add" onAction={onAddVariant} />
                <AttributeList attributes={product.productAttributes} onEditValue={onEditVariant} />
            </ScrollView>
            <FAB onPress={onVariants} iconName='color-palette-outline' />
        </>

    );
};

export default ProductDetailStatic;

const styles = StyleSheet.create({
    container: { flex: 1 },
});
