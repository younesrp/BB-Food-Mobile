import { useEffect } from 'react';
import {
  View, Text, Dimensions, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withTiming, withDelay,
  withSpring, withRepeat, withSequence, Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { COLORS, GRADIENTS, RADIUS } from '@/theme';

const { width, height } = Dimensions.get('window');

const HERO_IMAGE = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=90';

export default function LandingScreen() {
  const insets = useSafeAreaInsets();

  const imageScale = useSharedValue(1.08);
  const overlayOpacity = useSharedValue(0);
  const titleY = useSharedValue(40);
  const titleOpacity = useSharedValue(0);
  const subtitleY = useSharedValue(30);
  const subtitleOpacity = useSharedValue(0);
  const btnY = useSharedValue(40);
  const btnOpacity = useSharedValue(0);
  const chipOpacity = useSharedValue(0);
  const btnPulse = useSharedValue(1);

  useEffect(() => {
    imageScale.value = withTiming(1, {
      duration: 8000,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    overlayOpacity.value = withTiming(1, { duration: 800 });
    titleOpacity.value = withDelay(300, withTiming(1, { duration: 700 }));
    titleY.value = withDelay(300, withSpring(0, { stiffness: 80, damping: 18 }));
    subtitleOpacity.value = withDelay(600, withTiming(1, { duration: 700 }));
    subtitleY.value = withDelay(600, withSpring(0, { stiffness: 80, damping: 18 }));
    btnOpacity.value = withDelay(900, withTiming(1, { duration: 600 }));
    btnY.value = withDelay(900, withSpring(0, { stiffness: 80, damping: 18 }));
    chipOpacity.value = withDelay(1200, withTiming(1, { duration: 600 }));
    btnPulse.value = withDelay(
      2000,
      withRepeat(
        withSequence(
          withTiming(1.03, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
        ),
        -1,
        true,
      ),
    );
  }, []);

  const imageStyle = useAnimatedStyle(() => ({
    transform: [{ scale: imageScale.value }],
  }));
  const titleStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleY.value }],
  }));
  const subtitleStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
    transform: [{ translateY: subtitleY.value }],
  }));
  const btnStyle = useAnimatedStyle(() => ({
    opacity: btnOpacity.value,
    transform: [{ translateY: btnY.value }, { scale: btnPulse.value }],
  }));
  const chipStyle = useAnimatedStyle(() => ({ opacity: chipOpacity.value }));

  const handleStart = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.push('/(auth)/login');
  };

  const handleGuest = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.replace('/(tabs)');
  };

  const handleDriver = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/(driver-auth)/login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <Animated.View style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }, imageStyle]}>
        <Image
          source={{ uri: HERO_IMAGE }}
          style={{ width, height }}
          contentFit="cover"
          transition={400}
        />
      </Animated.View>

      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: overlayOpacity }}>
        <LinearGradient
          colors={['rgba(5,4,3,0.55)', 'transparent']}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, height: height * 0.35 }}
        />
        <LinearGradient
          colors={['transparent', 'rgba(5,4,3,0.75)', 'rgba(10,9,8,0.96)', COLORS.bg]}
          locations={[0, 0.35, 0.65, 1]}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: height * 0.7 }}
        />
      </Animated.View>

      <View style={{
        flex: 1, justifyContent: 'flex-end',
        paddingBottom: insets.bottom + 32,
        paddingHorizontal: 28,
      }}>
        <Animated.View style={[{ flexDirection: 'row', gap: 8, marginBottom: 28 }, chipStyle]}>
          {['Halal', '100% Frais', 'Livraison rapide'].map((tag) => (
            <View
              key={tag}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: RADIUS.pill,
                backgroundColor: 'rgba(250,247,242,0.08)',
                borderWidth: 1,
                borderColor: COLORS.borderDefault,
              }}
            >
              <Text style={{
                fontSize: 11,
                fontFamily: 'Outfit_600SemiBold',
                color: COLORS.textSecondary,
                letterSpacing: 0.4,
              }}>
                {tag}
              </Text>
            </View>
          ))}
        </Animated.View>

        <Animated.Text style={[{
          fontSize: 44,
          fontFamily: 'Cormorant_700Bold',
          color: COLORS.textPrimary,
          lineHeight: 50,
          letterSpacing: -1.4,
          marginBottom: 14,
        }, titleStyle]}>
          Une faim{'\n'}d'exception.
        </Animated.Text>

        <Animated.Text style={[{
          fontSize: 16,
          fontFamily: 'Outfit_400Regular',
          color: COLORS.textSecondary,
          lineHeight: 24,
          marginBottom: 36,
        }, subtitleStyle]}>
          Des saveurs authentiques, livrées en quelques minutes. Commandez comme un chef.
        </Animated.Text>

        <Animated.View style={btnStyle}>
          <TouchableOpacity onPress={handleStart} activeOpacity={0.88} style={{ marginBottom: 16 }}>
            <LinearGradient
              colors={[...GRADIENTS.ember]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: 56,
                borderRadius: RADIUS.xl,
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: COLORS.brandRed,
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.45,
                shadowRadius: 18,
                elevation: 10,
              }}
            >
              <Text style={{
                fontSize: 16,
                fontFamily: 'Outfit_700Bold',
                color: COLORS.textPrimary,
                letterSpacing: -0.2,
              }}>
                Commencer la commande
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleGuest} style={{ alignItems: 'center', paddingVertical: 8 }}>
            <Text style={{
              fontSize: 14,
              fontFamily: 'Outfit_400Regular',
              color: COLORS.textTertiary,
            }}>
              Continuer sans compte
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleDriver} style={{ alignItems: 'center', paddingVertical: 8 }}>
            <Text style={{
              fontSize: 14,
              fontFamily: 'Outfit_600SemiBold',
              color: COLORS.brandGold,
            }}>
              Espace livreur →
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}
