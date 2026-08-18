import { Text, View, type ViewStyle } from 'react-native';
import { COLORS, RADIUS, FONTS } from '@/theme';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default' | 'brand' | 'saffron';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  style?: ViewStyle;
  dot?: boolean;
}

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string; border: string }> = {
  success: { bg: 'rgba(74,155,117,0.12)', text: '#4A9B75', border: 'rgba(74,155,117,0.22)' },
  warning: { bg: 'rgba(196,160,53,0.12)', text: '#C4A035', border: 'rgba(196,160,53,0.22)' },
  danger:  { bg: 'rgba(196,69,58,0.12)', text: '#C4453A', border: 'rgba(196,69,58,0.22)' },
  info:    { bg: 'rgba(91,141,239,0.12)', text: '#5B8DEF', border: 'rgba(91,141,239,0.22)' },
  brand:   { bg: 'rgba(201,78,40,0.12)', text: COLORS.brand, border: 'rgba(201,78,40,0.28)' },
  saffron: { bg: 'rgba(201,164,92,0.12)', text: COLORS.accent, border: 'rgba(201,164,92,0.25)' },
  default: { bg: 'rgba(250,247,242,0.06)', text: COLORS.textSecondary, border: 'rgba(250,247,242,0.10)' },
};

export function Badge({ label, variant = 'default', size = 'sm', style, dot }: BadgeProps) {
  const v = VARIANT_STYLES[variant];
  return (
    <View style={[{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      paddingHorizontal: size === 'sm' ? 10 : 12,
      paddingVertical: size === 'sm' ? 4 : 6,
      borderRadius: RADIUS.pill,
      backgroundColor: v.bg,
      borderWidth: 1,
      borderColor: v.border,
      alignSelf: 'flex-start',
    }, style]}>
      {dot && (
        <View style={{ width: 5, height: 5, borderRadius: 2.5, backgroundColor: v.text }} />
      )}
      <Text style={{
        fontSize: size === 'sm' ? 11 : 13,
        fontFamily: FONTS.rn.sans.semibold,
        color: v.text,
        letterSpacing: 0.3,
      }}>
        {label}
      </Text>
    </View>
  );
}
