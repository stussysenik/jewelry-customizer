import { Button, Host, Picker, Slider } from '@expo/ui';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import {
  DEFAULT_CONFIG,
  FINISHES,
  GEMS,
  METALS,
  SIZES,
  formatPrice,
  priceFor,
  type Configuration,
  type Finish,
  type Gem,
  type Metal,
  type Size,
} from '../domain/config';
import type { Palette } from '../theme/tokens';
import { radius, space, type as typeScale } from '../theme/tokens';

const METAL_LABEL: Record<Metal, string> = {
  sterling: 'Sterling silver',
  gunmetal: 'Gunmetal',
  gold: 'Gold vermeil',
};

const FINISH_LABEL: Record<Finish, string> = {
  oxidized: 'Oxidized',
  polished: 'Polished',
};

const GEM_LABEL: Record<Gem, string> = {
  none: 'No stone',
  onyx: 'Onyx',
  garnet: 'Garnet',
  emerald: 'Emerald',
};

type Props = {
  config: Configuration;
  basePrice: number;
  palette: Palette;
  onChange: (patch: Partial<Configuration>) => void;
  onReset: () => void;
  onAdd: () => void;
};

export function Customizer({ config, basePrice, palette, onChange, onReset, onAdd }: Props) {
  const sizeIndex = SIZES.indexOf(config.size);

  return (
    <View style={styles.wrap}>
      <Text style={[styles.heading, { color: palette.ink }]}>Configure</Text>

      <Text style={[styles.label, { color: palette.inkMuted }]}>Metal</Text>
      <View style={[styles.row, { borderColor: palette.line }]}>
        <Host matchContents colorScheme="light">
          <Picker
            selectedValue={config.metal}
            onValueChange={(value) => onChange({ metal: value as Metal })}
            accessibilityLabel="Metal"
            testID="picker-metal"
          >
            {METALS.map((metal) => (
              <Picker.Item key={metal} label={METAL_LABEL[metal]} value={metal} />
            ))}
          </Picker>
        </Host>
        <Text style={[styles.value, { color: palette.ink }]}>{METAL_LABEL[config.metal]}</Text>
      </View>

      <Text style={[styles.label, { color: palette.inkMuted }]}>Finish</Text>
      <View style={[styles.row, { borderColor: palette.line }]}>
        <Host matchContents colorScheme="light">
          <Picker
            selectedValue={config.finish}
            onValueChange={(value) => onChange({ finish: value as Finish })}
            accessibilityLabel="Finish"
            testID="picker-finish"
          >
            {FINISHES.map((finish) => (
              <Picker.Item key={finish} label={FINISH_LABEL[finish]} value={finish} />
            ))}
          </Picker>
        </Host>
        <Text style={[styles.value, { color: palette.ink }]}>{FINISH_LABEL[config.finish]}</Text>
      </View>

      <Text style={[styles.label, { color: palette.inkMuted }]}>Stone</Text>
      <View style={[styles.row, { borderColor: palette.line }]}>
        <Host matchContents colorScheme="light">
          <Picker
            selectedValue={config.gem}
            onValueChange={(value) => onChange({ gem: value as Gem })}
            accessibilityLabel="Stone"
            testID="picker-gem"
          >
            {GEMS.map((gem) => (
              <Picker.Item key={gem} label={GEM_LABEL[gem]} value={gem} />
            ))}
          </Picker>
        </Host>
        <Text style={[styles.value, { color: palette.ink }]}>{GEM_LABEL[config.gem]}</Text>
      </View>

      <Text style={[styles.label, { color: palette.inkMuted }]}>Length</Text>
      <View style={[styles.row, { borderColor: palette.line }]}>
        <Host matchContents colorScheme="light">
          <Slider
            value={sizeIndex < 0 ? 0 : sizeIndex}
            min={0}
            max={SIZES.length - 1}
            step={1}
            onValueChange={(value) => {
              const size: Size = SIZES[Math.round(value)] ?? DEFAULT_CONFIG.size;
              onChange({ size });
            }}
            testID="slider-size"
          />
        </Host>
        <Text style={[styles.value, { color: palette.ink }]}>{config.size} in</Text>
      </View>

      <Text style={[styles.label, { color: palette.inkMuted }]}>Engraving</Text>
      <TextInput
        value={config.engraving}
        onChangeText={(engraving) => onChange({ engraving })}
        placeholder="Initials or short text"
        placeholderTextColor={palette.inkMuted}
        maxLength={14}
        testID="input-engraving"
        style={[
          styles.input,
          {
            borderColor: palette.line,
            color: palette.ink,
            backgroundColor: palette.surface,
          },
        ]}
      />

      <View style={styles.priceRow}>
        <Text style={[styles.priceLabel, { color: palette.inkMuted }]}>Price</Text>
        <Text style={[styles.price, { color: palette.ink }]}>{formatPrice(priceFor(basePrice, config))}</Text>
      </View>

      <View style={styles.actions}>
        <Host matchContents colorScheme="light">
          <Button label="Reset" variant="outlined" onPress={onReset} testID="button-reset" />
        </Host>
        <Host matchContents colorScheme="light">
          <Button label="Add to bag" onPress={onAdd} testID="button-add" />
        </Host>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm },
  heading: { fontSize: typeScale.title, fontWeight: '600' },
  label: { fontSize: typeScale.micro, letterSpacing: 0.8, textTransform: 'uppercase' },
  row: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderBottomWidth: 1,
    paddingBottom: space.sm,
  },
  value: { flex: 1, fontSize: typeScale.body },
  input: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    fontSize: typeScale.body,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: space.md,
  },
  priceLabel: { fontSize: typeScale.small, letterSpacing: 0.6, textTransform: 'uppercase' },
  price: { fontSize: typeScale.title, fontWeight: '600' },
  actions: { flexDirection: 'row', gap: space.md, alignItems: 'center' },
});
