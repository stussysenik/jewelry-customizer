import { DEFAULT_CONFIG, type Configuration } from '../domain/config';

export const CATEGORIES = ['all', 'crosses', 'rings', 'chains'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, 'all'>;
  subtitle: string;
  description: string;
  basePrice: number;
  defaults: Configuration;
};

export const PRODUCTS: Product[] = [
  {
    id: 'relic-cross',
    name: 'Relic Cross',
    category: 'crosses',
    subtitle: 'Fleur-de-lis pendant',
    description: 'A hand-finished gothic cross with flared arms and a tapered foot. Built from original geometry, not a cast of a branded piece.',
    basePrice: 285,
    defaults: DEFAULT_CONFIG,
  },
  {
    id: 'vault-cross',
    name: 'Vault Cross',
    category: 'crosses',
    subtitle: 'Oxidated signature cross',
    description: 'Heavy silver cross with deep relief and dark recesses. The studio piece for the customizer.',
    basePrice: 420,
    defaults: { ...DEFAULT_CONFIG, finish: 'oxidized' },
  },
  {
    id: 'thorn-cross',
    name: 'Thorn Cross',
    category: 'crosses',
    subtitle: 'Tapered arm cross',
    description: 'A slimmer cross with long tapered arms and a gem-set centre.',
    basePrice: 360,
    defaults: { ...DEFAULT_CONFIG, gem: 'onyx' },
  },
  {
    id: 'band-signet',
    name: 'Band Signet',
    category: 'rings',
    subtitle: 'Wide sterling band',
    description: 'A wide signet band with a flat face for engraving.',
    basePrice: 240,
    defaults: { ...DEFAULT_CONFIG, size: 20 },
  },
  {
    id: 'seal-ring',
    name: 'Seal Ring',
    category: 'rings',
    subtitle: 'Gem-set seal',
    description: 'A compact seal ring with a faceted stone and beveled shoulders.',
    basePrice: 395,
    defaults: { ...DEFAULT_CONFIG, gem: 'garnet' },
  },
  {
    id: 'link-chain',
    name: 'Link Chain',
    category: 'chains',
    subtitle: 'Cable chain, 20 inch',
    description: 'A solid cable chain sized to carry the cross pendants.',
    basePrice: 180,
    defaults: { ...DEFAULT_CONFIG, size: 20 },
  },
  {
    id: 'roll-chain',
    name: 'Roll Chain',
    category: 'chains',
    subtitle: 'Fine roll chain',
    description: 'A lighter roll chain for layered wear.',
    basePrice: 145,
    defaults: { ...DEFAULT_CONFIG, size: 18 },
  },
];

export function findProduct(id: string | undefined): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}
