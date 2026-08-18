import { StyleSheet } from 'react-native';
import { colors } from '../../../shared/src/design-system/colors';
import { fontSize, lineHeight, letterSpacing } from '../../../shared/src/design-system/typography';
import { FONT } from './fonts';

const { display: D, sans: S } = FONT.rn;

export const TEXT = StyleSheet.create({
  displayXl: {
    fontSize: fontSize.displayXl,
    fontFamily: D.bold,
    color: colors.textPrimary,
    lineHeight: lineHeight.displayXl + 4,
    letterSpacing: letterSpacing.tightest * fontSize.displayXl,
  },
  display: {
    fontSize: fontSize.display,
    fontFamily: D.bold,
    color: colors.textPrimary,
    lineHeight: lineHeight.display + 2,
    letterSpacing: letterSpacing.tighter * fontSize.display,
  },
  h1: {
    fontSize: fontSize.title1,
    fontFamily: D.bold,
    color: colors.textPrimary,
    lineHeight: lineHeight.title1 + 2,
    letterSpacing: letterSpacing.tight * fontSize.title1,
  },
  h2: {
    fontSize: fontSize.title2,
    fontFamily: S.bold,
    color: colors.textPrimary,
    lineHeight: lineHeight.title2 + 2,
    letterSpacing: letterSpacing.snug * fontSize.title2,
  },
  h3: {
    fontSize: fontSize.title3,
    fontFamily: S.semibold,
    color: colors.textPrimary,
    lineHeight: lineHeight.title3 + 2,
  },
  bodyLg: {
    fontSize: fontSize.bodyLg,
    fontFamily: S.regular,
    color: colors.textPrimary,
    lineHeight: lineHeight.bodyLg + 4,
  },
  body: {
    fontSize: fontSize.body,
    fontFamily: S.regular,
    color: colors.textPrimary,
    lineHeight: lineHeight.body + 4,
  },
  callout: {
    fontSize: fontSize.callout,
    fontFamily: S.medium,
    color: colors.textPrimary,
    lineHeight: lineHeight.callout + 2,
  },
  caption: {
    fontSize: fontSize.caption,
    fontFamily: S.regular,
    color: colors.textSecondary,
    lineHeight: lineHeight.caption + 2,
  },
  label: {
    fontSize: fontSize.micro,
    fontFamily: S.semibold,
    color: colors.textSecondary,
    lineHeight: lineHeight.micro + 2,
    letterSpacing: letterSpacing.wider * fontSize.micro,
    textTransform: 'uppercase',
  },
  price: {
    fontSize: fontSize.bodyLg,
    fontFamily: S.bold,
    color: colors.textPrimary,
    lineHeight: lineHeight.bodyLg + 2,
    letterSpacing: letterSpacing.tight * fontSize.bodyLg,
  },
});
