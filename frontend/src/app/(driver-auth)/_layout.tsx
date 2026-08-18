import { Stack } from 'expo-router';
import { COLORS } from '@/theme';

export default function DriverAuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORS.bg } }}>
      <Stack.Screen name="login" />
    </Stack>
  );
}
