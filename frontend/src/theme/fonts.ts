/**
 * Mobile typography — Cormorant (editorial) + Outfit (UI)
 */
export const FONT = {
  rn: {
    display: {
      regular: 'Cormorant_400Regular',
      medium: 'Cormorant_500Medium',
      semibold: 'Cormorant_600SemiBold',
      bold: 'Cormorant_700Bold',
    },
    sans: {
      regular: 'Outfit_400Regular',
      medium: 'Outfit_500Medium',
      semibold: 'Outfit_600SemiBold',
      bold: 'Outfit_700Bold',
      extrabold: 'Outfit_800ExtraBold',
    },
  },
} as const;

/** Alias for components expecting FONTS.rn.* */
export const FONTS = FONT;
