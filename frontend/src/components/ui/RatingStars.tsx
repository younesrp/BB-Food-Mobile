import { View, Text, StyleSheet, type ViewStyle } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
  useAnimatedGestureHandler, runOnJS,
} from 'react-native-reanimated';
import { COLORS, RADIUS } from '@/theme';

interface RatingStarsProps {
  rating: number;
  size?: number;
  style?: ViewStyle;
  showValue?: boolean;
  reviewCount?: number;
}

export function RatingStars({ rating, size = 12, style, showValue = true, reviewCount }: RatingStarsProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <View style={[{ flexDirection: 'row', alignItems: 'center', gap: 4 }, style]}>
      <View style={{ flexDirection: 'row', gap: 2 }}>
        {stars.map((s) => (
          <Text
            key={s}
            style={{ fontSize: size, color: s <= Math.round(rating) ? '#FACC15' : 'rgba(255,255,255,0.20)' }}
          >
            ★
          </Text>
        ))}
      </View>
      {showValue && (
        <Text style={{
          fontSize: size,
          fontFamily: 'Outfit_600SemiBold',
          color: COLORS.textPrimary,
        }}>
          {rating.toFixed(1)}
        </Text>
      )}
      {reviewCount !== undefined && (
        <Text style={{
          fontSize: size - 1,
          fontFamily: 'Outfit_400Regular',
          color: COLORS.textSecondary,
        }}>
          ({reviewCount})
        </Text>
      )}
    </View>
  );
}

interface QuantityStepperProps {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  min?: number;
  max?: number;
  size?: 'sm' | 'md';
}

export function QuantityStepper({
  quantity, onDecrement, onIncrement, min = 0, max = 99, size = 'md',
}: QuantityStepperProps) {
  const dim = size === 'sm' ? { btn: 28, font: 13 } : { btn: 36, font: 16 };

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <StepButton
        label="−"
        onPress={onDecrement}
        disabled={quantity <= min}
        size={dim.btn}
        variant={quantity <= 1 ? 'danger' : 'default'}
      />
      <Text style={{
        fontSize: dim.font,
        fontFamily: 'Cormorant_700Bold',
        color: COLORS.textPrimary,
        minWidth: 20,
        textAlign: 'center',
      }}>
        {quantity}
      </Text>
      <StepButton
        label="+"
        onPress={onIncrement}
        disabled={quantity >= max}
        size={dim.btn}
        variant="brand"
      />
    </View>
  );
}

function StepButton({
  label, onPress, disabled, size, variant,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  size: number;
  variant: 'brand' | 'default' | 'danger';
}) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const bg = variant === 'brand'
    ? COLORS.brandRed
    : variant === 'danger'
      ? 'rgba(239,68,68,0.15)'
      : 'rgba(255,255,255,0.10)';

  const textColor = variant === 'brand'
    ? COLORS.white
    : variant === 'danger'
      ? '#EF4444'
      : COLORS.textSecondary;

  return (
    <Animated.View style={animStyle}>
      <Animated.View
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.4 : 1,
        }}
      >
        <Text
          onPress={() => {
            if (disabled) return;
            scale.value = withSpring(0.85, { stiffness: 500, damping: 20 }, () => {
              scale.value = withSpring(1);
            });
            onPress();
          }}
          style={{ fontSize: size * 0.45, fontFamily: 'Outfit_700Bold', color: textColor }}
        >
          {label}
        </Text>
      </Animated.View>
    </Animated.View>
  );
}
