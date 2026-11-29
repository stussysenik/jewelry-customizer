import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../state/cart';
import { useTheme } from '../state/theme';
import { space, type as typeScale } from '../theme/tokens';

export function ScreenHeader({ title, eyebrow, back }: { title: string; eyebrow?: string; back?: boolean }) {
  const { palette, scheme, toggle } = useTheme();
  const { count } = useCart();

  return (
    <View style={[styles.wrap, { borderBottomColor: palette.line, backgroundColor: palette.bg }]}>
      <View style={styles.left}>
        {back ? (
          <Pressable onPress={() => router.back()} hitSlop={8} testID="button-back">
            <Text style={[styles.glyph, { color: palette.ink }]}>←</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.center}>
        {eyebrow ? <Text style={[styles.eyebrow, { color: palette.inkMuted }]}>{eyebrow}</Text> : null}
        <Text style={[styles.title, { color: palette.ink }]}>{title}</Text>
      </View>
      <View style={styles.right}>
        <Pressable onPress={toggle} hitSlop={8} testID="button-theme">
          <Text style={[styles.glyph, { color: palette.ink }]}>{scheme === 'light' ? '◐' : '◑'}</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/cart')} hitSlop={8} testID="button-cart">
          <Text style={[styles.glyph, { color: palette.ink }]}>Bag {count > 0 ? `(${count})` : ''}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    borderBottomWidth: 1,
    paddingHorizontal: space.lg,
  },
  left: { flex: 1, alignItems: 'flex-start' },
  center: { flex: 2, alignItems: 'center' },
  right: { flex: 1, flexDirection: 'row', justifyContent: 'flex-end', gap: space.md },
  eyebrow: { fontSize: typeScale.micro, letterSpacing: 1.2, textTransform: 'uppercase' },
  title: { fontSize: typeScale.title, fontWeight: '600' },
  glyph: { fontSize: typeScale.body },
});
