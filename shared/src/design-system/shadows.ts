/**
 * BB Ember — Shadow & Glow System
 * Warm-tinted shadows. Ember glow for CTAs.
 */

import { ember } from './colors';

/** React Native shadow objects */
export const rnShadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.28,
    shadowRadius: 24,
    elevation: 12,
  },
  ember: {
    shadowColor: ember.DEFAULT,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  emberLg: {
    shadowColor: ember.DEFAULT,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 32,
    elevation: 12,
  },
} as const;

/** CSS box-shadow strings for web */
export const cssShadow = {
  sm: '0 1px 2px rgba(5, 4, 3, 0.24), 0 1px 3px rgba(5, 4, 3, 0.12)',
  md: '0 4px 12px rgba(5, 4, 3, 0.28), 0 2px 4px rgba(5, 4, 3, 0.16)',
  lg: '0 12px 32px rgba(5, 4, 3, 0.36), 0 4px 8px rgba(5, 4, 3, 0.20)',
  inner: 'inset 0 1px 0 rgba(250, 247, 242, 0.06)',
  ember: `0 4px 24px ${ember.border}, 0 1px 3px rgba(5, 4, 3, 0.20)`,
  emberLg: `0 8px 40px rgba(201, 78, 40, 0.32), 0 2px 8px rgba(5, 4, 3, 0.24)`,
  glow: `0 0 60px rgba(201, 78, 40, 0.15)`,
} as const;
