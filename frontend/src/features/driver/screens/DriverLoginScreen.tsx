import { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView,
  KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { Input } from '@/components/ui/Input';
import { COLORS, RADIUS } from '@/theme';
import { useDriverStore } from '@/store/driver.store';
import { DriverService } from '../services/driver.service';

export default function DriverLoginScreen() {
  const insets = useSafeAreaInsets();
  const { setDriver } = useDriverStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const logoScale = useSharedValue(1);
  const logoStyle = useAnimatedStyle(() => ({ transform: [{ scale: logoScale.value }] }));

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const profile = await DriverService.login(email.trim(), password);
      setDriver(profile);
      router.replace('/(driver)/dashboard');
    } catch (e: any) {
      setError(e?.message ?? 'Connexion impossible. Vérifiez vos identifiants.');
    } finally {
      setLoading(false);
    }
  };

  const onLogoPress = () => {
    logoScale.value = withSpring(0.92, { stiffness: 500 }, () => {
      logoScale.value = withSpring(1, { stiffness: 300 });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: insets.top + 48,
          paddingBottom: insets.bottom + 40,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Logo */}
        <Animated.View style={[{ alignItems: 'center', marginBottom: 48 }, logoStyle]}>
          <TouchableOpacity onPress={onLogoPress} activeOpacity={1}>
            <LinearGradient
              colors={['#E8341C', '#FF7A35']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{
                width: 88, height: 88, borderRadius: 28,
                alignItems: 'center', justifyContent: 'center',
                shadowColor: '#E8341C', shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.5, shadowRadius: 20, elevation: 12,
                marginBottom: 20,
              }}
            >
              <Text style={{ fontSize: 44 }}>🛵</Text>
            </LinearGradient>
          </TouchableOpacity>
          <Text style={{
            fontSize: 28, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary,
            letterSpacing: -0.8, marginBottom: 6,
          }}>
            BB Driver
          </Text>
          <Text style={{
            fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary,
          }}>
            Espace livreurs professionnels
          </Text>
        </Animated.View>

        {/* Card */}
        <View style={{
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS['2xl'],
          padding: 24,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.07)',
        }}>
          <Text style={{
            fontSize: 22, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary,
            letterSpacing: -0.5, marginBottom: 6,
          }}>
            Connexion
          </Text>
          <Text style={{
            fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary,
            marginBottom: 28, lineHeight: 20,
          }}>
            Accédez à votre tableau de bord livreur.
          </Text>

          <View style={{ gap: 16 }}>
            <Input
              label="Email"
              placeholder="driver@bbfood.fr"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="emailAddress"
            />
            <Input
              label="Mot de passe"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPass}
              textContentType="password"
              rightIcon={
                <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_500Medium' }}>
                    {showPass ? 'Masquer' : 'Voir'}
                  </Text>
                </TouchableOpacity>
              }
            />
          </View>

          {error ? (
            <View style={{
              marginTop: 16, padding: 12, borderRadius: RADIUS.md,
              backgroundColor: 'rgba(239,68,68,0.12)',
              borderWidth: 1, borderColor: 'rgba(239,68,68,0.25)',
            }}>
              <Text style={{ fontSize: 13, color: '#EF4444', fontFamily: 'Outfit_500Medium' }}>
                {error}
              </Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.88}
            style={{ marginTop: 24 }}
          >
            <LinearGradient
              colors={['#E8341C', '#FF7A35']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: 58, borderRadius: RADIUS.xl,
                alignItems: 'center', justifyContent: 'center',
                opacity: loading ? 0.7 : 1,
                shadowColor: '#E8341C', shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
              }}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.2 }}>
                  Se connecter
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={{ alignItems: 'center', marginTop: 32 }}>
          <Text style={{ fontSize: 12, color: COLORS.textTertiary, fontFamily: 'Outfit_400Regular' }}>
            Pas encore livreur ?{' '}
            <Text style={{ color: COLORS.brandRed, fontFamily: 'Outfit_600SemiBold' }}>
              Contactez-nous
            </Text>
          </Text>
          <TouchableOpacity
            onPress={() => router.replace('/(auth)/login')}
            style={{ marginTop: 16 }}
          >
            <Text style={{ fontSize: 12, color: COLORS.textTertiary, fontFamily: 'Outfit_400Regular' }}>
              Vous êtes client ?{' '}
              <Text style={{ color: COLORS.textSecondary, fontFamily: 'Outfit_600SemiBold' }}>
                App client →
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
