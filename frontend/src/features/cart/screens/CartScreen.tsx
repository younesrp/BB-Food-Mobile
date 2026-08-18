import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
  withSequence, Layout, FadeIn, FadeOut,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS } from '@/theme';
import { useCartStore } from '@/store/cart.store';
import { formatPrice } from '@/utils';
import type { CartItem } from '@/features/cart/types';

// ── Cart Item Row ─────────────────────────────────────────────────────────────
function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCartStore();
  const rowHeight = useSharedValue(1);
  const rowOpacity = useSharedValue(1);

  const handleRemove = () => {
    rowOpacity.value = withSpring(0, { stiffness: 400 });
    setTimeout(() => removeItem(item.id), 200);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const supplementsSummary = item.supplements.map((s) => s.option.name).join(', ');

  return (
    <Animated.View
      entering={FadeIn.duration(250)}
      exiting={FadeOut.duration(200)}
      layout={Layout.springify()}
      style={{
        flexDirection: 'row', gap: 14,
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS['2xl'], padding: 14,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
        marginBottom: 12,
      }}
    >
      {/* Image */}
      {item.menuItem.imageUrl && (
        <Image
          source={{ uri: item.menuItem.imageUrl }}
          style={{ width: 80, height: 80, borderRadius: RADIUS.xl }}
          contentFit="cover"
        />
      )}

      {/* Info */}
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 15, fontFamily: 'Outfit_700Bold',
          color: COLORS.textPrimary, marginBottom: 3, letterSpacing: -0.2,
        }}>
          {item.menuItem.name}
        </Text>
        {supplementsSummary.length > 0 && (
          <Text style={{
            fontSize: 12, color: COLORS.textSecondary,
            fontFamily: 'Outfit_400Regular', lineHeight: 17, marginBottom: 8,
          }} numberOfLines={2}>
            {supplementsSummary}
          </Text>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Qty controls */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                if (item.quantity === 1) handleRemove();
                else updateQuantity(item.id, item.quantity - 1);
              }}
              style={{
                width: 30, height: 30, borderRadius: 15,
                backgroundColor: item.quantity === 1 ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.10)',
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Text style={{
                fontSize: 15, fontFamily: 'Outfit_700Bold',
                color: item.quantity === 1 ? '#EF4444' : COLORS.textSecondary,
              }}>
                {item.quantity === 1 ? '🗑' : '−'}
              </Text>
            </TouchableOpacity>
            <Text style={{ fontSize: 16, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
              {item.quantity}
            </Text>
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                updateQuantity(item.id, item.quantity + 1);
              }}
              style={{
                width: 30, height: 30, borderRadius: 15,
                backgroundColor: COLORS.brandRed,
                alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#fff' }}>+</Text>
            </TouchableOpacity>
          </View>

          {/* Price */}
          <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
            {formatPrice(item.totalPrice)}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

// ── Promo Code Input ──────────────────────────────────────────────────────────
function PromoCodeRow() {
  return (
    <View style={{
      backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'],
      flexDirection: 'row', alignItems: 'center', gap: 12,
      paddingHorizontal: 16, marginBottom: 20,
      borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', height: 52,
    }}>
      <Text style={{ fontSize: 16 }}>🏷</Text>
      <Text style={{ flex: 1, fontSize: 14, color: COLORS.textTertiary, fontFamily: 'Outfit_400Regular' }}>
        Code promo…
      </Text>
      <TouchableOpacity style={{
        backgroundColor: 'rgba(232,52,28,0.15)',
        borderRadius: 10, paddingHorizontal: 12, paddingVertical: 6,
      }}>
        <Text style={{ fontSize: 12, fontFamily: 'Outfit_600SemiBold', color: COLORS.brandRed }}>Appliquer</Text>
      </TouchableOpacity>
    </View>
  );
}

// ── Main Cart Screen ──────────────────────────────────────────────────────────
export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const { items, restaurantName, subtotal, clearCart } = useCartStore();
  const deliveryFee = 0;
  const total = subtotal() + deliveryFee;
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  const btnScale = useSharedValue(1);
  const btnAnim = useAnimatedStyle(() => ({ transform: [{ scale: btnScale.value }] }));

  if (items.length === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 40 }}>
        <FadeInView index={0} style={{ alignItems: 'center' }}>
        <Text style={{ fontSize: 64, marginBottom: 20 }}>🛒</Text>
        <Text style={{ fontSize: 24, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 10 }}>
          Votre panier est vide
        </Text>
        <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', textAlign: 'center', lineHeight: 22, marginBottom: 32 }}>
          Parcourez nos restaurants et ajoutez vos plats préférés.
        </Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/explore')} activeOpacity={0.88}>
          <LinearGradient
            colors={['#E8341C', '#FF7A35']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={{
              paddingHorizontal: 32, paddingVertical: 14, borderRadius: RADIUS['2xl'],
              shadowColor: COLORS.brandRed, shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.45, shadowRadius: 16, elevation: 8,
            }}
          >
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
              Explorer les restaurants
            </Text>
          </LinearGradient>
        </TouchableOpacity>
        </FadeInView>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ height: insets.top }} />

      {/* Header */}
      <FadeInView index={0} style={{
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 20, paddingVertical: 16,
      }}>
        <View>
          <Text style={{ fontSize: 26, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.7 }}>
            Votre panier
          </Text>
          <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
            {restaurantName} · {itemCount} article{itemCount > 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => { clearCart(); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); }}
          style={{
            paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10,
            backgroundColor: 'rgba(239,68,68,0.12)',
          }}
        >
          <Text style={{ fontSize: 12, fontFamily: 'Outfit_600SemiBold', color: '#EF4444' }}>Vider</Text>
        </TouchableOpacity>
      </FadeInView>

      {/* Items */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 180 }}
      >
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}

        <PromoCodeRow />

        {/* Summary */}
        <View style={{
          backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'], padding: 20,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)', gap: 12,
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>Sous-total</Text>
            <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>{formatPrice(subtotal())}</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>Livraison</Text>
            <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: '#22C55E' }}>
              {deliveryFee === 0 ? 'Gratuite' : formatPrice(deliveryFee)}
            </Text>
          </View>
          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.07)' }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>Total</Text>
            <Text style={{ fontSize: 20, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
              {formatPrice(total)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout CTA */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: insets.bottom + 16, paddingTop: 16, paddingHorizontal: 20,
        backgroundColor: COLORS.bg,
        borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)',
      }}>
        <Animated.View style={btnAnim}>
          <TouchableOpacity
            onPress={() => {
              btnScale.value = withSequence(
                withSpring(0.96, { stiffness: 500 }),
                withSpring(1, { stiffness: 300 }),
              );
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              router.push('/checkout');
            }}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={['#E8341C', '#FF7A35']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={{
                height: 60, borderRadius: RADIUS['2xl'],
                flexDirection: 'row', alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 24,
                shadowColor: COLORS.brandRed, shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.50, shadowRadius: 20, elevation: 12,
              }}
            >
              <View style={{
                backgroundColor: 'rgba(255,255,255,0.20)', borderRadius: 12,
                paddingHorizontal: 10, paddingVertical: 5,
              }}>
                <Text style={{ fontSize: 12, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                  {itemCount} article{itemCount > 1 ? 's' : ''}
                </Text>
              </View>
              <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.2 }}>
                Passer commande
              </Text>
              <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: 'rgba(255,255,255,0.80)' }}>
                {formatPrice(total)}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}
