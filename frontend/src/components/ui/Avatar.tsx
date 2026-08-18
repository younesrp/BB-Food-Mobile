import { View, Text, type ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { COLORS, RADIUS } from '@/theme';

interface AvatarProps {
  uri?: string | null;
  name?: string;
  size?: number;
  style?: ViewStyle;
}

export function Avatar({ uri, name, size = 44, style }: AvatarProps) {
  const initials = name
    ? name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  return (
    <View
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          overflow: 'hidden',
          backgroundColor: COLORS.bgElevated,
          borderWidth: 1.5,
          borderColor: 'rgba(255,255,255,0.10)',
          alignItems: 'center',
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {uri ? (
        <Image
          source={{ uri }}
          style={{ width: size, height: size }}
          contentFit="cover"
        />
      ) : (
        <Text style={{
          fontSize: size * 0.36,
          fontFamily: 'Outfit_700Bold',
          color: COLORS.textPrimary,
        }}>
          {initials}
        </Text>
      )}
    </View>
  );
}
