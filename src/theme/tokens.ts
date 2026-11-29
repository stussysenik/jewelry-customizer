export type Palette = {
  bg: string;
  surface: string;
  surfaceAlt: string;
  line: string;
  ink: string;
  inkMuted: string;
  accent: string;
  danger: string;
};

export const light: Palette = {
  bg: '#F4F3F1',
  surface: '#FFFFFF',
  surfaceAlt: '#EAE8E4',
  line: '#D5D2CC',
  ink: '#141416',
  inkMuted: '#6D6A65',
  accent: '#7A2230',
  danger: '#9B2C2C',
};

export const dark: Palette = {
  bg: '#0B0B0D',
  surface: '#151518',
  surfaceAlt: '#202024',
  line: '#33333A',
  ink: '#F2F0ED',
  inkMuted: '#9A9791',
  accent: '#C4485B',
  danger: '#E06B6B',
};

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const type = {
  micro: 11,
  small: 12,
  body: 14,
  title: 18,
  display: 28,
} as const;

export const radius = {
  sm: 2,
  md: 4,
  lg: 6,
} as const;
