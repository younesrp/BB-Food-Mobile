import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { View, type ViewStyle } from 'react-native';
import { COLORS } from '@/theme';

interface SafeAreaProps {
  children: React.ReactNode;
  style?: ViewStyle;
  edges?: ('top' | 'bottom' | 'left' | 'right')[];
  background?: string;
}

export function SafeArea({
  children,
  style,
  edges = ['top', 'bottom'],
  background = COLORS.bg,
}: SafeAreaProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        {
          flex: 1,
          backgroundColor: background,
          paddingTop: edges.includes('top') ? insets.top : 0,
          paddingBottom: edges.includes('bottom') ? insets.bottom : 0,
          paddingLeft: edges.includes('left') ? insets.left : 0,
          paddingRight: edges.includes('right') ? insets.right : 0,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
