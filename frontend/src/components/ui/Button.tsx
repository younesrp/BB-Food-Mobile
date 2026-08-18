import {
  View,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, RADIUS, SHADOW, SPRING, PRESS, FONTS, GRADIENTS } from '@/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'saffron';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
}

const SIZES: Record<Size, { height: number; fontSize: number; px: number; radius: number }> = {
  sm: { height: 44, fontSize: 14, px: 18, radius: RADIUS.md },
  md: { height: 52, fontSize: 15, px: 24, radius: RADIUS.lg },
  lg: { height: 56, fontSize: 16, px: 28, radius: RADIUS.xl },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
}: ButtonProps) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled || loading) return;
    scale.value = withSpring(PRESS.scale, SPRING.snappy, () => {
      scale.value = withSpring(1, SPRING.gentle);
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  const dim = SIZES[size];
  const isPrimary = variant === 'primary';
  const isSaffron = variant === 'saffron';
  const isSecondary = variant === 'secondary';
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  const containerStyle: ViewStyle = {
    height: dim.height,
    paddingHorizontal: dim.px,
    borderRadius: dim.radius,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    alignSelf: fullWidth ? 'stretch' : 'flex-start',
    opacity: disabled || loading ? 0.45 : 1,
    overflow: 'hidden',
    ...(isSecondary && {
      backgroundColor: 'rgba(250, 247, 242, 0.05)',
      borderWidth: 1,
      borderColor: 'rgba(250, 247, 242, 0.10)',
    }),
    ...(isGhost && { backgroundColor: 'transparent' }),
    ...(isDanger && {
      backgroundColor: COLORS.dangerMuted,
      borderWidth: 1,
      borderColor: 'rgba(196, 69, 58, 0.25)',
    }),
    ...(isSaffron && SHADOW.md),
  };

  const labelStyle: TextStyle = {
    fontSize: dim.fontSize,
    fontFamily: FONTS.rn.sans.bold,
    letterSpacing: -0.2,
    color: isSecondary || isGhost
      ? COLORS.textPrimary
      : isDanger
        ? COLORS.danger
        : isSaffron
          ? COLORS.textInverse
          : '#FDFBF7',
  };

  const content = (
    <>
      {leftIcon}
      {loading ? (
        <ActivityIndicator size="small" color="#FDFBF7" />
      ) : (
        <Text style={labelStyle}>{label}</Text>
      )}
      {rightIcon}
    </>
  );

  const gradientColors = isSaffron
    ? [...GRADIENTS.saffron]
    : [COLORS.brandDeep, COLORS.brand, COLORS.brandBright];

  return (
    <AnimatedTouchable
      onPress={handlePress}
      activeOpacity={1}
      style={[animStyle, style]}
      disabled={disabled || loading}
    >
      {isPrimary || isSaffron ? (
        <LinearGradient
          colors={gradientColors as [string, string, ...string[]]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[containerStyle, isPrimary && SHADOW.ember]}
        >
          <View style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 1,
            backgroundColor: 'rgba(250, 247, 242, 0.18)',
          }} />
          {content}
        </LinearGradient>
      ) : (
        <Animated.View style={containerStyle}>{content}</Animated.View>
      )}
    </AnimatedTouchable>
  );
}
