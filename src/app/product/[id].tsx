import { useLocalSearchParams, router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Customizer } from '../../components/Customizer';
import { JewelryViewer } from '../../components/JewelryViewer';
import { ScreenHeader } from '../../components/ScreenHeader';
import { findProduct } from '../../data/catalog';
import { DEFAULT_CONFIG, priceFor, resetConfig, updateConfig, type Configuration } from '../../domain/config';
import { useCart } from '../../state/cart';
import { useTheme } from '../../state/theme';
import { space, type as typeScale } from '../../theme/tokens';

export default function ProductDetail() {
  const params = useLocalSearchParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = findProduct(id);
  const { palette } = useTheme();
  const { add } = useCart();
  const [config, setConfig] = useState<Configuration>(product?.defaults ?? resetConfig(DEFAULT_CONFIG));

  if (!product) {
    return (
      <View style={[styles.root, { backgroundColor: palette.bg }]}>
        <ScreenHeader title="Piece not found" eyebrow="Studio" back />
        <View style={styles.empty}>
          <Text style={[styles.emptyTitle, { color: palette.ink }]}>No such piece</Text>
          <Text style={[styles.emptyBody, { color: palette.inkMuted }]}>
            The catalog has no piece with this id. Return to the collection to choose another.
          </Text>
        </View>
      </View>
    );
  }

  const change = (patch: Partial<Configuration>) => setConfig((current) => updateConfig(current, patch));

  const addToBag = () => {
    add({
      key: `${product.id}-${Date.now()}`,
      productId: product.id,
      name: product.name,
      configuration: config,
      price: priceFor(product.basePrice, config),
    });
    router.push('/cart');
  };

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <ScreenHeader title={product.name} eyebrow={product.category} back />
      <ScrollView contentContainerStyle={styles.content}>
        <JewelryViewer config={config} palette={palette} />
        <Text style={[styles.subtitle, { color: palette.inkMuted }]}>{product.subtitle}</Text>
        <Text style={[styles.description, { color: palette.ink }]}>{product.description}</Text>
        <Customizer
          config={config}
          basePrice={product.basePrice}
          palette={palette}
          onChange={change}
          onReset={() => setConfig(resetConfig(product.defaults))}
          onAdd={addToBag}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: space.lg, gap: space.sm, paddingBottom: space.xxl },
  subtitle: { fontSize: typeScale.small, letterSpacing: 0.8, textTransform: 'uppercase' },
  description: { fontSize: typeScale.body, lineHeight: 21 },
  empty: { flex: 1, padding: space.xl, gap: space.sm },
  emptyTitle: { fontSize: typeScale.title, fontWeight: '600' },
  emptyBody: { fontSize: typeScale.body, lineHeight: 20 },
});
