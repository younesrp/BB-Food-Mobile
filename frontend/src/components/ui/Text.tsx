import { Text, type TextStyle, type TextProps } from 'react-native';
import { COLORS, TEXT } from '@/theme';

type Variant = keyof typeof TEXT;

interface BBTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  children: React.ReactNode;
}

export function BBText({ variant = 'body', color, style, children, ...rest }: BBTextProps) {
  return (
    <Text
      style={[TEXT[variant] as TextStyle, color ? { color } : undefined, style]}
      {...rest}
    >
      {children}
    </Text>
  );
}

/** Editorial display headline — Cormorant */
export function Display({ children, style, ...rest }: TextProps) {
  return (
    <Text style={[TEXT.display, style]} {...rest}>{children}</Text>
  );
}

/** Section label — micro uppercase */
export function Label({ children, style, ...rest }: TextProps) {
  return (
    <Text style={[TEXT.label, style]} {...rest}>{children}</Text>
  );
}
