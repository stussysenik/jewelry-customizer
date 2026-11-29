import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenHeader } from '../components/ScreenHeader';
import { formatPrice } from '../domain/config';
import { useCart, type CartLine } from '../state/cart';
import { useTheme } from '../state/theme';
import { radius, space, type as typeScale } from '../theme/tokens';

export default function Cart() {
  const { palette } = useTheme();
  const { lines, count, total, remove } = useCart();

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <ScreenHeader title="Bag" eyebrow="Concept cart" back />
      <FlatList
        data={lines}
        keyExtractor={(line) => line.key}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: palette.ink }]}>Bag is empty</Text>
            <Text style={[styles.emptyBody, { color: palette.inkMuted }]}>
              Configure a piece in the studio and add it here.
            </Text>
            <Pressable onPress={() => router.push('/')} testID="button-browse">
              <Text style={[styles.link, { color: palette.accent }]}>Browse the collection</Text>
            </Pressable>
          </View>
        }
        renderItem={({ item }) => <CartRow line={item} onRemove={() => remove(item.key)} />}
        ListFooterComponent={
          lines.length > 0 ? (
            <View style={[styles.total, { borderTopColor: palette.line }]}>
              <Text style={[styles.totalLabel, { color: palette.inkMuted }]}>{count} piece{count === 1 ? '' : 's'}</Text>
              <Text style={[styles.totalValue, { color: palette.ink }]}>{formatPrice(total)}</Text>
            </View>
          ) : undefined
        }
      />
    </View>
  );
}

function CartRow({ line, onRemove }: { line: CartLine; onRemove: () => void }) {
  const { palette } = useTheme();
  const { configuration } = line;
  return (
    <View style={[styles.row, { backgroundColor: palette.surface, borderColor: palette.line }]}>
      <View style={styles.rowBody}>
        <Text style={[styles.name, { color: palette.ink }]}>{line.name}</Text>
        <Text style={[styles.detail, { color: palette.inkMuted }]}>
          {configuration.metal} · {configuration.finish} · {configuration.size} in · {configuration.gem}
        </Text>
        {configuration.engraving ? (
          <Text style={[styles.detail, { color: palette.inkMuted }]}>Engraving: {configuration.engraving}</Text>
        ) : null}
        <Text style={[styles.price, { color: palette.ink }]}>{formatPrice(line.price)}</Text>
      </View>
      <Pressable onPress={onRemove} hitSlop={8} testID={`remove-${line.key}`}>
        <Text style={[styles.remove, { color: palette.accent }]}>Remove</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { padding: space.lg, gap: space.md, paddingBottom: space.xxl },
  row: { flexDirection: 'row', borderWidth: 1, borderRadius: radius.lg, padding: space.md, gap: space.md },
  rowBody: { flex: 1, gap: space.xs },
  name: { fontSize: typeScale.body, fontWeight: '600' },
  detail: { fontSize: typeScale.small, textTransform: 'capitalize' },
  price: { fontSize: typeScale.body, fontWeight: '600', marginTop: space.xs },
  remove: { fontSize: typeScale.small },
  total: { flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, paddingTop: space.md, marginTop: space.md },
  totalLabel: { fontSize: typeScale.small, textTransform: 'uppercase', letterSpacing: 0.8 },
  totalValue: { fontSize: typeScale.title, fontWeight: '600' },
  empty: { padding: space.xl, gap: space.sm },
  emptyTitle: { fontSize: typeScale.title, fontWeight: '600' },
  emptyBody: { fontSize: typeScale.body, lineHeight: 20 },
  link: { fontSize: typeScale.body, marginTop: space.sm },
});
