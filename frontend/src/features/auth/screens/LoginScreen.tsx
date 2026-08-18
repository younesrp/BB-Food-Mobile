import { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { Input } from '@/components/ui/Input';
import { FadeInView } from '@/components/motion';
import { COLORS, GRADIENTS, RADIUS } from '@/theme';
import { useAuthStore } from '@/store/auth.store';

type AuthMode = 'login' | 'register';

// Social button component
function SocialButton({
  label, color, textColor, onPress, icon,
}: {
  label: string; color: string; textColor: string;
  onPress: () => void; icon: string;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={animStyle}>
      <TouchableOpacity
        onPress={() => {
          scale.value = withSpring(0.95, { stiffness: 400 }, () => { scale.value = withSpring(1); });
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        activeOpacity={1}
        style={{
          flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
          gap: 10, height: 52, borderRadius: RADIUS.xl,
          backgroundColor: color, borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.12)',
        }}
      >
        <Text style={{ fontSize: 20 }}>{icon}</Text>
        <Text style={{
          fontSize: 15, fontFamily: 'Outfit_600SemiBold', color: textColor,
        }}>
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const { setUser } = useAuthStore();

  const dividerOpacity = useSharedValue(1);

  const handleSocialLogin = async (provider: 'google' | 'facebook' | 'guest') => {
    setLoading(true);
    setError('');
    // Mock auth — replace with real Firebase in production
    await new Promise((r) => setTimeout(r, 800));
    const mockUser = {
      id: 'u1',
      firebaseUid: 'firebase-uid-mock',
      email: provider === 'guest' ? 'guest@bbfood.fr' : `${provider}@bbfood.fr`,
      fullName: provider === 'guest' ? 'Invité' : provider === 'google' ? 'Utilisateur Google' : 'Utilisateur Facebook',
      role: 'CUSTOMER' as const,
    };
    setUser(mockUser);
    setLoading(false);
    router.replace('/(tabs)');
  };

  const handleEmailAuth = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    if (mode === 'register' && !name.trim()) {
      setError('Veuillez entrer votre nom');
      return;
    }
    setLoading(true);
    setError('');
    await new Promise((r) => setTimeout(r, 1000));
    const mockUser = {
      id: 'u2',
      firebaseUid: 'firebase-uid-email',
      email,
      fullName: mode === 'register' ? name : 'Utilisateur',
      role: 'CUSTOMER' as const,
    };
    setUser(mockUser);
    setLoading(false);
    router.replace('/(tabs)');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: COLORS.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32, paddingHorizontal: 24, paddingTop: insets.top + 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <FadeInView index={0}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: COLORS.bgElevated,
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 36,
              borderWidth: 1, borderColor: COLORS.borderDefault,
            }}
          >
            <Text style={{ fontSize: 18, color: COLORS.textPrimary }}>←</Text>
          </TouchableOpacity>
        </FadeInView>

        <FadeInView index={1}>
          <View style={{ marginBottom: 36 }}>
            <Text style={{
              fontSize: 36, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary,
              letterSpacing: -0.8, marginBottom: 10, lineHeight: 42,
            }}>
              {mode === 'login' ? 'Bon retour 👋' : 'Créer un compte'}
            </Text>
            <Text style={{
              fontSize: 16, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary,
              lineHeight: 24,
            }}>
              {mode === 'login'
                ? 'Connectez-vous pour accéder à vos commandes et favoris.'
                : 'Rejoignez BB Food et profitez de nos meilleures offres.'}
            </Text>
          </View>
        </FadeInView>

        <FadeInView index={2}>
          <View style={{ gap: 12, marginBottom: 28 }}>
            <SocialButton
              label="Continuer avec Google"
              color={COLORS.bgElevated}
              textColor={COLORS.textPrimary}
              icon="G"
              onPress={() => handleSocialLogin('google')}
            />
            <SocialButton
              label="Continuer avec Facebook"
              color="#1877F2"
              textColor="#fff"
              icon="f"
              onPress={() => handleSocialLogin('facebook')}
            />
            <SocialButton
              label="Continuer en tant qu'invité"
              color={COLORS.bgCanvas}
              textColor={COLORS.textSecondary}
              icon="👤"
              onPress={() => handleSocialLogin('guest')}
            />
          </View>
        </FadeInView>

        <FadeInView index={3}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 28 }}>
            <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderDefault }} />
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_500Medium', color: COLORS.textTertiary }}>
              ou par email
            </Text>
            <View style={{ flex: 1, height: 1, backgroundColor: COLORS.borderDefault }} />
          </View>
        </FadeInView>

        <FadeInView index={4}>
          <View style={{ gap: 16, marginBottom: 24 }}>
            {mode === 'register' && (
              <Input
                label="Nom complet"
                placeholder="Jean Dupont"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                textContentType="name"
              />
            )}
            <Input
              label="Email"
              placeholder="votre@email.fr"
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
              textContentType={mode === 'login' ? 'password' : 'newPassword'}
              rightIcon={
                <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary }}>
                    {showPass ? 'Masquer' : 'Voir'}
                  </Text>
                </TouchableOpacity>
              }
            />
          </View>
        </FadeInView>

        <FadeInView index={5}>
          {error ? (
            <View style={{
              padding: 12, borderRadius: RADIUS.lg,
              backgroundColor: 'rgba(239,68,68,0.12)',
              borderWidth: 1, borderColor: 'rgba(239,68,68,0.25)',
              marginBottom: 16,
            }}>
              <Text style={{ fontSize: 13, color: '#EF4444', fontFamily: 'Outfit_500Medium' }}>{error}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={handleEmailAuth}
            disabled={loading}
            style={{ marginBottom: 20 }}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={[...GRADIENTS.ember]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={{
                height: 56, borderRadius: RADIUS.xl,
                alignItems: 'center', justifyContent: 'center',
                opacity: loading ? 0.7 : 1,
              }}
            >
              <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                {loading ? '...' : mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 4 }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
              {mode === 'login' ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
            </Text>
            <TouchableOpacity onPress={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
              <Text style={{ fontSize: 14, color: COLORS.brandRed, fontFamily: 'Outfit_700Bold' }}>
                {mode === 'login' ? 'S\'inscrire' : 'Se connecter'}
              </Text>
            </TouchableOpacity>
          </View>
        </FadeInView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
