import { View, type ViewStyle } from 'react-native';
import { COLORS, RADIUS, SHADOW } from '@/theme';

type Variant = 'default' | 'elevated' | 'glass' | 'inset';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: Variant;
  padding?: number;
}

const variants: Record<Variant, ViewStyle> = {
  default: {
    backgroundColor: COLORS.bgSurface,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  elevated: {
    backgroundColor: COLORS.bgElevated,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    ...SHADOW.md,
  },
  glass: {
    backgroundColor: 'rgba(250, 247, 242, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(250, 247, 242, 0.08)',
  },
  inset: {
    backgroundColor: COLORS.bgCanvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
};

export function Card({
  children,
  style,
  variant = 'default',
  padding = 20,
}: CardProps) {
  return (
    <View
      style={[
        {
          borderRadius: RADIUS.xl,
          padding,
          overflow: 'hidden',
        },
        variants[variant],
        style,
      ]}
    >
      {/* Warm top highlight — signature BB Ember surface */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 16,
          right: 16,
          height: 1,
          backgroundColor: 'rgba(250, 247, 242, 0.06)',
        }}
      />
      {children}
    </View>
  );
}
