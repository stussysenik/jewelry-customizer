export const METALS = ['sterling', 'gunmetal', 'gold'] as const;
export type Metal = (typeof METALS)[number];

export const FINISHES = ['polished', 'oxidized'] as const;
export type Finish = (typeof FINISHES)[number];

export const SIZES = [18, 20, 22, 24] as const;
export type Size = (typeof SIZES)[number];

export const GEMS = ['none', 'onyx', 'garnet', 'emerald'] as const;
export type Gem = (typeof GEMS)[number];

export type Configuration = {
  metal: Metal;
  finish: Finish;
  size: Size;
  engraving: string;
  gem: Gem;
};

export const DEFAULT_CONFIG: Configuration = {
  metal: 'sterling',
  finish: 'oxidized',
  size: 20,
  engraving: '',
  gem: 'none',
};

/** All axes are closed unions, so a patch cannot carry an unknown value. */
export function updateConfig(current: Configuration, patch: Partial<Configuration>): Configuration {
  return { ...current, ...patch };
}

export function resetConfig(defaults: Configuration): Configuration {
  return { ...defaults };
}

const METAL_PRICE: Record<Metal, number> = {
  sterling: 0,
  gunmetal: 45,
  gold: 320,
};

const GEM_PRICE: Record<Gem, number> = {
  none: 0,
  onyx: 60,
  garnet: 85,
  emerald: 140,
};

const FINISH_PRICE: Record<Finish, number> = {
  oxidized: 0,
  polished: 25,
};

export function priceFor(base: number, config: Configuration): number {
  return base + METAL_PRICE[config.metal] + GEM_PRICE[config.gem] + FINISH_PRICE[config.finish];
}

export const METAL_COLOR: Record<Metal, string> = {
  sterling: '#C9CDD2',
  gunmetal: '#4A4D52',
  gold: '#D6A94B',
};

export const GEM_COLOR: Record<Gem, string> = {
  none: '#000000',
  onyx: '#16161A',
  garnet: '#7A1F2B',
  emerald: '#1F5C45',
};

export function formatPrice(value: number): string {
  return `$${value.toLocaleString('en-US')}`;
}
