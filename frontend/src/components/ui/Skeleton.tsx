import { View, type ViewStyle } from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence,
} from 'react-native-reanimated';
import { useEffect } from 'react';
import { COLORS, RADIUS } from '@/theme';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({ width = '100%', height = 20, borderRadius = RADIUS.md, style }: SkeletonProps) {
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 700 }),
        withTiming(0.4, { duration: 700 }),
      ),
      -1,
      false,
    );
  }, []);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width, height, borderRadius, backgroundColor: 'rgba(255,255,255,0.08)' },
        animStyle,
        style,
      ]}
    />
  );
}

export function SkeletonRestaurantCard() {
  return (
    <View style={{ gap: 10 }}>
      <Skeleton height={180} borderRadius={RADIUS['2xl']} />
      <View style={{ paddingHorizontal: 4, gap: 8 }}>
        <Skeleton height={18} width="60%" />
        <Skeleton height={14} width="40%" />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Skeleton height={12} width={60} />
          <Skeleton height={12} width={60} />
          <Skeleton height={12} width={60} />
        </View>
      </View>
    </View>
  );
}

export function SkeletonMenuCard() {
  return (
    <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
      <Skeleton width={80} height={80} borderRadius={RADIUS.lg} />
      <View style={{ flex: 1, gap: 8 }}>
        <Skeleton height={16} width="70%" />
        <Skeleton height={12} width="90%" />
        <Skeleton height={12} width="40%" />
      </View>
    </View>
  );
}
