import { useEffect } from 'react';
import {
  useFonts,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold,
  Outfit_700Bold,
  Outfit_800ExtraBold,
} from '@expo-google-fonts/outfit';
import {
  Cormorant_400Regular,
  Cormorant_500Medium,
  Cormorant_600SemiBold,
  Cormorant_700Bold,
} from '@expo-google-fonts/cormorant';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import { queryClient } from '@/lib/queryClient';
import { COLORS } from '@/theme';

SplashScreen.preventAutoHideAsync();

const stackOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.bg },
  animation: 'fade_from_bottom' as const,
  animationDuration: 280,
};

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    Outfit_800ExtraBold,
    Cormorant_400Regular,
    Cormorant_500Medium,
    Cormorant_600SemiBold,
    Cormorant_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) SplashScreen.hideAsync();
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <StatusBar style="light" backgroundColor={COLORS.bg} />
          <Stack screenOptions={stackOptions}>
            <Stack.Screen name="index" options={{ animation: 'fade' }} />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            <Stack.Screen name="(driver-auth)" />
            <Stack.Screen name="(driver)" />
            <Stack.Screen
              name="(driver)/active-order"
              options={{ animation: 'slide_from_bottom', presentation: 'modal', gestureEnabled: true, gestureDirection: 'vertical' }}
            />
            <Stack.Screen name="restaurant/[id]/index" options={{ animation: 'slide_from_right', gestureEnabled: true }} />
            <Stack.Screen name="restaurant/[id]/item/[itemId]" options={{ animation: 'slide_from_bottom', presentation: 'modal', gestureEnabled: true, gestureDirection: 'vertical' }} />
            <Stack.Screen name="cart/index" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="checkout/index" options={{ animation: 'slide_from_right' }} />
            <Stack.Screen name="order/[orderId]/tracking" options={{ animation: 'slide_from_right' }} />
          </Stack>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
