/**
 * BB Ember — Typography System
 * Fraunces (editorial display) + Plus Jakarta Sans (UI clarity)
 * Apple-level line heights and negative tracking on large sizes.
 */

export const fontFamily = {
  display: 'Fraunces',
  sans: 'Plus Jakarta Sans',
  /** React Native font family keys */
  rn: {
    display: {
      regular: 'Fraunces_400Regular',
      medium: 'Fraunces_500Medium',
      semibold: 'Fraunces_600SemiBold',
      bold: 'Fraunces_700Bold',
    },
    sans: {
      regular: 'PlusJakartaSans_400Regular',
      medium: 'PlusJakartaSans_500Medium',
      semibold: 'PlusJakartaSans_600SemiBold',
      bold: 'PlusJakartaSans_700Bold',
      extrabold: 'PlusJakartaSans_800ExtraBold',
    },
  },
} as const;

export const fontSize = {
  micro: 11,
  caption: 13,
  callout: 14,
  body: 15,
  bodyLg: 17,
  title3: 18,
  title2: 22,
  title1: 28,
  display: 40,
  displayXl: 48,
} as const;

export const lineHeight = {
  micro: 14,
  caption: 18,
  callout: 20,
  body: 22,
  bodyLg: 26,
  title3: 24,
  title2: 28,
  title1: 34,
  display: 44,
  displayXl: 52,
} as const;

export const letterSpacing = {
  tightest: -0.03,
  tighter: -0.025,
  tight: -0.02,
  snug: -0.015,
  normal: 0,
  wide: 0.04,
  wider: 0.06,
  widest: 0.08,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const;

/** Named text styles — platform-agnostic specs */
export const textStyles = {
  displayXl: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.displayXl,
    lineHeight: lineHeight.displayXl,
    letterSpacing: letterSpacing.tightest,
    fontWeight: fontWeight.semibold,
  },
  display: {
    fontFamily: fontFamily.display,
    fontSize: fontSize.display,
    lineHeight: lineHeight.display,
    letterSpacing: letterSpacing.tighter,
    fontWeight: fontWeight.semibold,
  },
  title1: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.title1,
    lineHeight: lineHeight.title1,
    letterSpacing: letterSpacing.tight,
    fontWeight: fontWeight.bold,
  },
  title2: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.title2,
    lineHeight: lineHeight.title2,
    letterSpacing: letterSpacing.snug,
    fontWeight: fontWeight.semibold,
  },
  title3: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.title3,
    lineHeight: lineHeight.title3,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.semibold,
  },
  bodyLg: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.bodyLg,
    lineHeight: lineHeight.bodyLg,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
  },
  body: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.body,
    lineHeight: lineHeight.body,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
  },
  callout: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.callout,
    lineHeight: lineHeight.callout,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.medium,
  },
  caption: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.caption,
    lineHeight: lineHeight.caption,
    letterSpacing: letterSpacing.normal,
    fontWeight: fontWeight.regular,
  },
  label: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.micro,
    lineHeight: lineHeight.micro,
    letterSpacing: letterSpacing.wider,
    fontWeight: fontWeight.semibold,
    textTransform: 'uppercase' as const,
  },
  price: {
    fontFamily: fontFamily.sans,
    fontSize: fontSize.bodyLg,
    lineHeight: lineHeight.bodyLg,
    letterSpacing: letterSpacing.tight,
    fontWeight: fontWeight.bold,
  },
} as const;
