import { useState } from 'react';
import {
  View, TextInput, Text,
  type TextInputProps, type ViewStyle,
} from 'react-native';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, interpolateColor,
} from 'react-native-reanimated';
import { COLORS, RADIUS, FONTS, DURATION } from '@/theme';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
}

export function Input({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  containerStyle,
  ...props
}: InputProps) {
  const focusAnim = useSharedValue(0);

  const borderStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      focusAnim.value,
      [0, 1],
      [
        error ? COLORS.danger : COLORS.borderDefault,
        error ? COLORS.danger : COLORS.brand,
      ],
    ),
  }));

  return (
    <View style={containerStyle}>
      {label && (
        <Text style={{
          fontSize: 11,
          fontFamily: FONTS.rn.sans.semibold,
          color: COLORS.textSecondary,
          marginBottom: 8,
          letterSpacing: 0.8,
          textTransform: 'uppercase',
        }}>
          {label}
        </Text>
      )}
      <Animated.View style={[{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(250, 247, 242, 0.04)',
        borderRadius: RADIUS.md,
        borderWidth: 1.5,
        paddingHorizontal: 16,
        gap: 10,
        height: 52,
      }, borderStyle]}>
        {leftIcon}
        <TextInput
          style={{
            flex: 1,
            fontSize: 15,
            fontFamily: FONTS.rn.sans.regular,
            color: COLORS.textPrimary,
          }}
          placeholderTextColor={COLORS.textTertiary}
          onFocus={() => { focusAnim.value = withTiming(1, { duration: DURATION.fast }); }}
          onBlur={() => { focusAnim.value = withTiming(0, { duration: DURATION.fast }); }}
          {...props}
        />
        {rightIcon}
      </Animated.View>
      {error && (
        <Text style={{ fontSize: 12, fontFamily: FONTS.rn.sans.regular, color: COLORS.danger, marginTop: 6 }}>
          {error}
        </Text>
      )}
      {hint && !error && (
        <Text style={{ fontSize: 12, fontFamily: FONTS.rn.sans.regular, color: COLORS.textMuted, marginTop: 6 }}>
          {hint}
        </Text>
      )}
    </View>
  );
}
