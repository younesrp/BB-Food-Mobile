/**
 * BB Ember — Motion System
 * Snappy, intentional. Uber Eats speed + Apple restraint.
 */

/** React Native Reanimated spring configs */
export const spring = {
  /** Button press, toggles — fast, no overshoot */
  snappy: { stiffness: 380, damping: 28, mass: 0.8 },
  /** Cards, sheets — smooth settle */
  gentle: { stiffness: 220, damping: 26, mass: 1 },
  /** Modals, hero elements — deliberate */
  soft: { stiffness: 160, damping: 22, mass: 1.1 },
  /** List stagger items */
  stagger: { stiffness: 300, damping: 30, mass: 0.9 },
} as const;

export const duration = {
  instant: 100,
  fast: 180,
  normal: 280,
  slow: 420,
  deliberate: 600,
  page: 350,
} as const;

/** CSS cubic-bezier curves for web */
export const easing = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  enter: 'cubic-bezier(0, 0, 0.2, 1)',
  exit: 'cubic-bezier(0.4, 0, 1, 1)',
  emphasis: 'cubic-bezier(0.2, 0, 0, 1)',
  bounce: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;

export const stagger = {
  fast: 40,
  normal: 60,
  slow: 80,
} as const;

/** Press scale values */
export const press = {
  scale: 0.97,
  scaleSubtle: 0.985,
} as const;

/** Entrance animation offsets */
export const entrance = {
  translateY: 12,
  translateYSmall: 8,
  opacity: 0,
} as const;
