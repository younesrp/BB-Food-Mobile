import { useEffect, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withDelay,
  withTiming, withRepeat, withSequence, Easing,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS } from '@/theme';
import { useCartStore } from '@/store/cart.store';
import { formatPrice } from '@/utils';

type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';
type Step = 'type' | 'address' | 'confirm' | 'success';

// ── Success animation ─────────────────────────────────────────────────────────
function SuccessScreen() {
  const insets = useSafeAreaInsets();
  const circleScale = useSharedValue(0);
  const checkOpacity = useSharedValue(0);
  const checkScale = useSharedValue(0.5);
  const textOpacity = useSharedValue(0);
  const textY = useSharedValue(20);
  const glowOpacity = useSharedValue(0);

  useEffect(() => {
    glowOpacity.value = withDelay(0, withTiming(1, { duration: 600 }));
    circleScale.value = withDelay(200, withSpring(1, { stiffness: 80, damping: 12 }));
    checkOpacity.value = withDelay(600, withTiming(1, { duration: 400 }));
    checkScale.value = withDelay(600, withSpring(1, { stiffness: 200, damping: 14 }));
    textOpacity.value = withDelay(900, withTiming(1, { duration: 600 }));
    textY.value = withDelay(900, withSpring(0, { stiffness: 80, damping: 18 }));
  }, []);

  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: circleScale.value }] }));
  const checkStyle = useAnimatedStyle(() => ({ opacity: checkOpacity.value, transform: [{ scale: checkScale.value }] }));
  const textStyle = useAnimatedStyle(() => ({ opacity: textOpacity.value, transform: [{ translateY: textY.value }] }));
  const glowStyle = useAnimatedStyle(() => ({ opacity: glowOpacity.value }));

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 }}>
      {/* Ambient glow */}
      <Animated.View style={[glowStyle, {
        position: 'absolute',
        width: 300, height: 300, borderRadius: 150,
        backgroundColor: 'rgba(34,197,94,0.08)',
        alignSelf: 'center',
      }]} />

      {/* Success circle */}
      <Animated.View style={[circleStyle, {
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: 'rgba(34,197,94,0.15)',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 32,
        borderWidth: 2, borderColor: 'rgba(34,197,94,0.30)',
      }]}>
        <Animated.Text style={[checkStyle, { fontSize: 44 }]}>✓</Animated.Text>
      </Animated.View>

      {/* Text */}
      <Animated.View style={[textStyle, { alignItems: 'center' }]}>
        <Text style={{ fontSize: 28, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, textAlign: 'center', letterSpacing: -0.7, marginBottom: 12 }}>
          Commande confirmée !
        </Text>
        <Text style={{ fontSize: 15, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', textAlign: 'center', lineHeight: 23, marginBottom: 12 }}>
          Votre commande est en cours de préparation. Vous recevrez une notification dès qu'elle sera prête.
        </Text>
        <View style={{
          backgroundColor: 'rgba(34,197,94,0.12)', borderRadius: 12,
          paddingHorizontal: 16, paddingVertical: 8,
          borderWidth: 1, borderColor: 'rgba(34,197,94,0.25)', marginBottom: 40,
        }}>
          <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: '#22C55E' }}>
            ⏱ Estimation : 20–30 minutes
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => { router.replace('/order/o1/tracking'); }}
          activeOpacity={0.88}
          style={{ marginBottom: 16, alignSelf: 'stretch' }}
        >
          <LinearGradient
            colors={['#E8341C', '#FF7A35']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={{
              height: 58, borderRadius: RADIUS['2xl'],
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff' }}>Suivre ma commande</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
          <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
            Retour à l'accueil
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

// ── Order type selector ───────────────────────────────────────────────────────
const ORDER_TYPES = [
  { id: 'DINE_IN' as OrderType, label: 'Sur place', icon: '🪑', desc: 'Je mange sur place' },
  { id: 'TAKEAWAY' as OrderType, label: 'À emporter', icon: '🛍', desc: 'Je récupère au comptoir' },
  { id: 'DELIVERY' as OrderType, label: 'Livraison', icon: '🚗', desc: 'Livré à mon adresse' },
];

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function CheckoutScreen() {
  const insets = useSafeAreaInsets();
  const { items, restaurantName, subtotal, clearCart } = useCartStore();
  const [step, setStep] = useState<Step>('type');
  const [orderType, setOrderType] = useState<OrderType>('TAKEAWAY');
  const [loading, setLoading] = useState(false);
  const total = subtotal();

  if (step === 'success') return <SuccessScreen />;

  const handleConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    clearCart();
    setStep('success');
    setLoading(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ height: insets.top }} />

      {/* Header */}
      <FadeInView index={0} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingVertical: 16 }}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.08)',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 18, color: COLORS.textPrimary }}>←</Text>
        </TouchableOpacity>
        <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.6 }}>
          Finaliser la commande
        </Text>
      </FadeInView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 140 }}
      >
        {/* Order type */}
        <FadeInView index={1}>
        <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
          Mode de commande
        </Text>
        <View style={{ gap: 10, marginBottom: 28 }}>
          {ORDER_TYPES.map((type) => (
            <TouchableOpacity
              key={type.id}
              onPress={() => { setOrderType(type.id); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
              style={{
                flexDirection: 'row', alignItems: 'center', gap: 14,
                padding: 16, borderRadius: RADIUS['2xl'],
                backgroundColor: orderType === type.id ? 'rgba(232,52,28,0.12)' : COLORS.bgCard,
                borderWidth: 2,
                borderColor: orderType === type.id ? 'rgba(232,52,28,0.40)' : 'rgba(255,255,255,0.06)',
              }}
            >
              <Text style={{ fontSize: 28 }}>{type.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                  {type.label}
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                  {type.desc}
                </Text>
              </View>
              {orderType === type.id && (
                <View style={{
                  width: 22, height: 22, borderRadius: 11,
                  backgroundColor: COLORS.brandRed,
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 12, color: '#fff', fontFamily: 'Outfit_700Bold' }}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
        </FadeInView>

        {/* Order summary */}
        <FadeInView index={2}>
        <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
          Récapitulatif
        </Text>
        <View style={{
          backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'], padding: 16,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', marginBottom: 16,
        }}>
          <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', marginBottom: 12 }}>
            {restaurantName}
          </Text>
          {items.map((item) => (
            <View key={item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <Text style={{ fontSize: 14, color: COLORS.textPrimary, fontFamily: 'Outfit_400Regular', flex: 1 }}>
                {item.quantity}× {item.menuItem.name}
              </Text>
              <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                {formatPrice(item.totalPrice)}
              </Text>
            </View>
          ))}
          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.07)', marginVertical: 12 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>Total</Text>
            <Text style={{ fontSize: 20, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
              {formatPrice(total)}
            </Text>
          </View>
        </View>

        {/* Payment method */}
        <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
          Paiement
        </Text>
        <View style={{
          backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'], padding: 16,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
          flexDirection: 'row', alignItems: 'center', gap: 12,
        }}>
          <Text style={{ fontSize: 24 }}>💳</Text>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>Carte bancaire</Text>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>Paiement sécurisé à la livraison</Text>
          </View>
          <Text style={{ fontSize: 12, color: COLORS.brandRed, fontFamily: 'Outfit_600SemiBold' }}>Changer</Text>
        </View>
        </FadeInView>
      </ScrollView>

      {/* Bottom CTA */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: insets.bottom + 16, paddingTop: 16, paddingHorizontal: 20,
        backgroundColor: COLORS.bg,
        borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)',
      }}>
        <TouchableOpacity onPress={handleConfirm} disabled={loading} activeOpacity={0.88}>
          <LinearGradient
            colors={['#E8341C', '#FF7A35']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={{
              height: 60, borderRadius: RADIUS['2xl'],
              alignItems: 'center', justifyContent: 'center',
              opacity: loading ? 0.7 : 1,
              shadowColor: COLORS.brandRed, shadowOffset: { width: 0, height: 12 },
              shadowOpacity: 0.50, shadowRadius: 20, elevation: 12,
            }}
          >
            <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.2 }}>
              {loading ? 'Confirmation…' : `Confirmer · ${formatPrice(total)}`}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}
