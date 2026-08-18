/**
 * BB Ember — Border Radius
 * Intentional mix — not everything is rounded-xl.
 */

export const radii = {
  none: 0,
  xs: 6,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  pill: 9999,
} as const;

/** Component-specific radius assignments */
export const componentRadii = {
  button: radii.lg,
  buttonLg: radii.xl,
  input: radii.md,
  card: radii.xl,
  cardLg: radii['2xl'],
  modal: radii['2xl'],
  badge: radii.pill,
  avatar: radii.md,
  thumbnail: radii.md,
  chip: radii.pill,
} as const;
