/**
 * BB Ember — Brand & Design Principles
 * Creative direction: Apple spacing · Uber Eats usability · Premium restaurant soul
 */

export const brand = {
  name: 'BB Food',
  designSystem: 'BB Ember',
  tagline: 'Premium food, delivered with fire.',
} as const;

export const principles = {
  premium: 'Warm ink surfaces, editorial typography, intentional glow — never cold zinc templates.',
  memorable: 'Fraunces headlines + ember gradient CTAs create a signature the user remembers.',
  conversion: '52px touch targets, single primary action per screen, price always visible.',
  unique: 'Saffron accents for premium tiers. Cream text hierarchy. No generic Tailwind purple-on-dark.',
  modern: 'Snappy 180ms interactions, staggered entrances, haptic press feedback on mobile.',
} as const;

export const voice = {
  tone: 'Confident, warm, direct — like a great maître d\'.',
  headlines: 'Short, appetite-driven. Lead with benefit.',
  labels: 'Uppercase micro-labels with wide tracking for scanability.',
  errors: 'Human, actionable. Never blame the user.',
} as const;
