import { type ViewStyle } from 'react-native';
import Animated, { FadeInDown, FadeInUp, FadeIn } from 'react-native-reanimated';
import { STAGGER, DURATION } from '@/theme';

type Direction = 'up' | 'down' | 'none';

interface FadeInViewProps {
  children: React.ReactNode;
  delay?: number;
  index?: number;
  direction?: Direction;
  style?: ViewStyle;
  duration?: number;
}

export function FadeInView({
  children,
  delay = 0,
  index = 0,
  direction = 'up',
  style,
  duration = DURATION.normal,
}: FadeInViewProps) {
  const totalDelay = delay + index * STAGGER.normal;

  const entering =
    direction === 'down'
      ? FadeInDown.delay(totalDelay).duration(duration).springify().damping(20).stiffness(280)
      : direction === 'up'
        ? FadeInUp.delay(totalDelay).duration(duration).springify().damping(20).stiffness(280)
        : FadeIn.delay(totalDelay).duration(duration);

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
