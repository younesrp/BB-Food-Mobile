/**
 * BB Ember — Color System
 * Warm ink backgrounds + ember fire brand + saffron premium accents.
 * Avoids cold zinc/slate generic dark-mode palettes.
 */

export const ink = {
  void: '#050403',
  base: '#0A0908',
  canvas: '#0F0D0B',
  surface: '#161412',
  elevated: '#1E1B18',
  overlay: '#282422',
  muted: '#332F2C',
} as const;

export const ember = {
  DEFAULT: '#C94E28',
  bright: '#E0653A',
  glow: '#F07848',
  deep: '#9E3A1C',
  muted: 'rgba(201, 78, 40, 0.12)',
  subtle: 'rgba(201, 78, 40, 0.06)',
  border: 'rgba(201, 78, 40, 0.28)',
  ring: 'rgba(201, 78, 40, 0.45)',
} as const;

export const saffron = {
  DEFAULT: '#C9A45C',
  light: '#DFC18A',
  deep: '#A8843E',
  muted: 'rgba(201, 164, 92, 0.12)',
  border: 'rgba(201, 164, 92, 0.25)',
} as const;

export const cream = {
  50: '#FDFBF7',
  100: '#FAF7F2',
  200: '#E8E4DD',
  300: '#C4BEB5',
  400: '#9A948A',
  500: '#736D64',
  600: '#524E47',
  700: '#3D3A35',
} as const;

export const semantic = {
  success: '#4A9B75',
  successMuted: 'rgba(74, 155, 117, 0.12)',
  warning: '#C4A035',
  warningMuted: 'rgba(196, 160, 53, 0.12)',
  danger: '#C4453A',
  dangerMuted: 'rgba(196, 69, 58, 0.12)',
  info: '#5B8DEF',
  infoMuted: 'rgba(91, 141, 239, 0.12)',
} as const;

export const border = {
  subtle: 'rgba(250, 247, 242, 0.04)',
  DEFAULT: 'rgba(250, 247, 242, 0.08)',
  strong: 'rgba(250, 247, 242, 0.14)',
  focus: ember.ring,
} as const;

export const gradients = {
  ember: ['#C94E28', '#E0653A', '#F07848'] as const,
  emberSoft: ['rgba(201, 78, 40, 0.18)', 'rgba(224, 101, 58, 0.06)'] as const,
  saffron: ['#A8843E', '#C9A45C', '#DFC18A'] as const,
  surface: ['rgba(250, 247, 242, 0.06)', 'rgba(250, 247, 242, 0.02)'] as const,
  heroOverlay: ['transparent', 'rgba(5, 4, 3, 0.92)'] as const,
  cardShine: ['rgba(250, 247, 242, 0.04)', 'transparent'] as const,
} as const;

/** Flat semantic map for cross-platform consumption */
export const colors = {
  bg: ink.base,
  bgCanvas: ink.canvas,
  bgSurface: ink.surface,
  bgElevated: ink.elevated,
  bgOverlay: ink.overlay,

  brand: ember.DEFAULT,
  brandBright: ember.bright,
  brandGlow: ember.glow,
  brandDeep: ember.deep,
  brandMuted: ember.muted,

  accent: saffron.DEFAULT,
  accentLight: saffron.light,
  accentMuted: saffron.muted,

  textPrimary: cream[100],
  textSecondary: cream[400],
  textTertiary: cream[500],
  textMuted: cream[600],
  textInverse: ink.void,

  borderSubtle: border.subtle,
  borderDefault: border.DEFAULT,
  borderStrong: border.strong,

  ...semantic,

  /** @deprecated Use ink.canvas */
  bgSecondary: ink.canvas,
  /** @deprecated Use ink.surface */
  bgCard: ink.surface,
  /** @deprecated Use ember.DEFAULT */
  brandRed: ember.DEFAULT,
  /** @deprecated Use ember.bright */
  brandOrange: ember.bright,
  /** @deprecated Use saffron.DEFAULT */
  brandGold: saffron.DEFAULT,
  /** @deprecated Use saffron.light */
  brandGoldLight: saffron.light,
  /** @deprecated Use semantic.success */
  brandGreen: semantic.success,
} as const;
