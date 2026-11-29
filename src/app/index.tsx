import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { CATEGORIES, PRODUCTS, type Category, type Product } from '../data/catalog';
import { METAL_COLOR, formatPrice } from '../domain/config';
import { useTheme } from '../state/theme';
import { radius, space, type as typeScale } from '../theme/tokens';

export default function Storefront() {
  const { palette } = useTheme();
  const { width } = useWindowDimensions();
  const [category, setCategory] = useState<Category>('all');
  const columns = width > 900 ? 3 : width > 560 ? 2 : 2;

  const products = useMemo(
    () => (category === 'all' ? PRODUCTS : PRODUCTS.filter((item) => item.category === category)),
    [category],
  );

  const header = (
    <View>
      <View style={[styles.hero, { backgroundColor: palette.surface, borderColor: palette.line }]}>
        <Text style={[styles.eyebrow, { color: palette.inkMuted }]}>Concept store · Gothic sterling</Text>
        <Text style={[styles.heroTitle, { color: palette.ink }]}>Wear the dark.</Text>
        <Text style={[styles.heroBody, { color: palette.inkMuted }]}>
          Original cross, ring and chain studies. Configure a piece and see it turn in your hand.
        </Text>
        <Pressable
          onPress={() => router.push(`/product/${PRODUCTS[1].id}`)}
          testID="button-hero"
          style={[styles.heroCta, { backgroundColor: palette.ink }]}
        >
          <Text style={[styles.heroCtaText, { color: palette.bg }]}>Open the studio piece</Text>
        </Pressable>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
        {CATEGORIES.map((item) => {
          const active = item === category;
          return (
            <Pressable
              key={item}
              onPress={() => setCategory(item)}
              testID={`chip-${item}`}
              style={[
                styles.chip,
                {
                  borderColor: active ? palette.ink : palette.line,
                  backgroundColor: active ? palette.ink : palette.surface,
                },
              ]}
            >
              <Text style={[styles.chipText, { color: active ? palette.bg : palette.inkMuted }]}>{item}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <ScreenHeader title="Reliquary" eyebrow="Studio" />
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={columns}
        columnWrapperStyle={styles.column}
        contentContainerStyle={styles.list}
        ListHeaderComponent={header}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.inkMuted }]}>No pieces in this category</Text>
        }
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

function ProductCard({ product }: { product: Product }) {
  const { palette } = useTheme();
  return (
    <Pressable
      onPress={() => router.push(`/product/${product.id}`)}
      testID={`product-${product.id}`}
      style={[styles.card, { backgroundColor: palette.surface, borderColor: palette.line }]}
    >
      <View style={[styles.art, { backgroundColor: palette.surfaceAlt }]}>
        <Text style={[styles.cross, { color: METAL_COLOR[product.defaults.metal] }]}>✝</Text>
      </View>
      <Text style={[styles.name, { color: palette.ink }]}>{product.name}</Text>
      <Text style={[styles.subtitle, { color: palette.inkMuted }]}>{product.subtitle}</Text>
      <Text style={[styles.price, { color: palette.ink }]}>{formatPrice(product.basePrice)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: space.lg, paddingBottom: space.xxl },
  hero: {
    borderWidth: 1,
    borderRadius: radius.lg,
    padding: space.xl,
    gap: space.sm,
    marginBottom: space.lg,
  },
  eyebrow: { fontSize: typeScale.micro, letterSpacing: 1.4, textTransform: 'uppercase' },
  heroTitle: { fontSize: 36, fontWeight: '600', letterSpacing: -1 },
  heroBody: { fontSize: typeScale.body, lineHeight: 20 },
  heroCta: { alignSelf: 'flex-start', borderRadius: radius.sm, paddingVertical: space.sm, paddingHorizontal: space.lg, marginTop: space.sm },
  heroCtaText: { fontSize: typeScale.small, fontWeight: '600' },
  chips: { marginBottom: space.lg },
  chip: { borderWidth: 1, borderRadius: radius.lg, paddingVertical: space.sm, paddingHorizontal: space.md, marginRight: space.sm },
  chipText: { fontSize: typeScale.small, textTransform: 'capitalize' },
  column: { gap: space.md },
  card: { flex: 1, borderWidth: 1, borderRadius: radius.lg, padding: space.md, marginBottom: space.md, gap: space.xs },
  art: { height: 120, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', marginBottom: space.sm },
  cross: { fontSize: 72, lineHeight: 80 },
  name: { fontSize: typeScale.body, fontWeight: '600' },
  subtitle: { fontSize: typeScale.small },
  price: { fontSize: typeScale.small, fontWeight: '600', marginTop: space.xs },
  empty: { fontSize: typeScale.body, padding: space.xl },
});
