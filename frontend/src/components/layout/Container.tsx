import { ScrollView, View, type ViewStyle, type ScrollViewProps } from 'react-native';
import { COLORS } from '@/theme';

interface ContainerProps extends ScrollViewProps {
  children: React.ReactNode;
  style?: ViewStyle;
  px?: number;
  scrollable?: boolean;
}

export function Container({
  children, style, px = 20, scrollable = false, ...props
}: ContainerProps) {
  const content = (
    <View style={[{ paddingHorizontal: px, flex: scrollable ? undefined : 1 }, style]}>
      {children}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: px }}
        style={{ flex: 1, backgroundColor: COLORS.bg }}
        {...props}
      >
        {children}
      </ScrollView>
    );
  }

  return content;
}
