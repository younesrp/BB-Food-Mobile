import { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList, ActivityIndicator, RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
  FadeIn, SlideInRight, Layout,
} from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { useDriverStore } from '@/store/driver.store';
import { useAvailableOrders, useAcceptOrder, useRejectOrder } from '../hooks/useDriverOrders';
import { COLORS, RADIUS } from '@/theme';
import type { DriverOrder } from '../types';

function OrderCard({ order, onAccept, onReject, accepting, rejecting }: {
  order: DriverOrder;
  onAccept: () => void;
  onReject: () => void;
  accepting: boolean;
  rejecting: boolean;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const press = () => {
    scale.value = withSpring(0.98, { stiffness: 400 }, () => { scale.value = withSpring(1); });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const minutesAgo = Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000);

  return (
    <Animated.View
      entering={FadeIn.duration(300)}
      layout={Layout.springify()}
      style={[animStyle, { marginBottom: 16 }]}
    >
      <TouchableOpacity onPress={press} activeOpacity={1}>
        <View style={{
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS['2xl'],
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.08)',
        }}>
          {/* Top stripe */}
          <LinearGradient
            colors={['rgba(255,122,53,0.15)', 'transparent']}
            style={{ padding: 16, paddingBottom: 12 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <View style={{
                    backgroundColor: 'rgba(255,122,53,0.25)',
                    paddingHorizontal: 8, paddingVertical: 3,
                    borderRadius: RADIUS.pill,
                  }}>
                    <Text style={{ fontSize: 10, fontFamily: 'Outfit_700Bold', color: COLORS.brandOrange, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                      Nouvelle
                    </Text>
                  </View>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
                    il y a {minutesAgo} min
                  </Text>
                </View>
                <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.4 }}>
                  {order.orderNumber}
                </Text>
                <Text style={{ fontSize: 14, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary, marginTop: 2 }}>
                  {order.restaurantName}
                </Text>
              </View>
              {/* Earning badge */}
              <View style={{
                backgroundColor: 'rgba(34,197,94,0.18)',
                borderRadius: RADIUS.lg,
                padding: 12,
                alignItems: 'center',
                minWidth: 70,
              }}>
                <Text style={{ fontSize: 18, fontFamily: 'Cormorant_700Bold', color: COLORS.brandGreen, letterSpacing: -0.5 }}>
                  +{order.driverEarning.toFixed(2)}€
                </Text>
                <Text style={{ fontSize: 10, fontFamily: 'Outfit_400Regular', color: 'rgba(34,197,94,0.7)', marginTop: 2 }}>
                  gains
                </Text>
              </View>
            </View>
          </LinearGradient>

          {/* Info row */}
          <View style={{ paddingHorizontal: 16, paddingBottom: 14 }}>
            <View style={{ flexDirection: 'row', gap: 16, marginBottom: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 14 }}>📍</Text>
                <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                  {order.distanceKm.toFixed(1)} km
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 14 }}>⏱</Text>
                <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                  ~{order.estimatedMinutes} min
                </Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 14 }}>🛍</Text>
                <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                  {order.items.length} article{order.items.length > 1 ? 's' : ''}
                </Text>
              </View>
            </View>

            {/* Addresses */}
            <View style={{
              backgroundColor: 'rgba(255,255,255,0.04)',
              borderRadius: RADIUS.lg,
              padding: 12,
              gap: 10,
              marginBottom: 16,
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.brandOrange, marginTop: 4 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 10, fontFamily: 'Outfit_500Medium', color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 2 }}>
                    Collecte
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textPrimary, lineHeight: 18 }}>
                    {order.restaurantAddress}
                  </Text>
                </View>
              </View>
              <View style={{ width: 1, height: 12, backgroundColor: 'rgba(255,255,255,0.1)', marginLeft: 3.5 }} />
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
                <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.brandGreen, marginTop: 4 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 10, fontFamily: 'Outfit_500Medium', color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 2 }}>
                    Livraison
                  </Text>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textPrimary, lineHeight: 18 }}>
                    {order.deliveryAddress}
                  </Text>
                </View>
              </View>
            </View>

            {/* Actions */}
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  onReject();
                }}
                disabled={accepting || rejecting}
                style={{ flex: 1 }}
                activeOpacity={0.85}
              >
                <View style={{
                  height: 50, borderRadius: RADIUS.xl,
                  backgroundColor: 'rgba(239,68,68,0.12)',
                  borderWidth: 1, borderColor: 'rgba(239,68,68,0.3)',
                  alignItems: 'center', justifyContent: 'center',
                  opacity: rejecting ? 0.6 : 1,
                }}>
                  {rejecting ? (
                    <ActivityIndicator size="small" color="#EF4444" />
                  ) : (
                    <Text style={{ fontSize: 14, fontFamily: 'Outfit_700Bold', color: '#EF4444' }}>
                      ✕ Refuser
                    </Text>
                  )}
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                  onAccept();
                }}
                disabled={accepting || rejecting}
                style={{ flex: 2 }}
                activeOpacity={0.88}
              >
                <LinearGradient
                  colors={['#22C55E', '#16A34A']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{
                    height: 50, borderRadius: RADIUS.xl,
                    alignItems: 'center', justifyContent: 'center',
                    opacity: accepting ? 0.7 : 1,
                    shadowColor: '#22C55E', shadowOffset: { width: 0, height: 6 },
                    shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
                  }}
                >
                  {accepting ? (
                    <ActivityIndicator size="small" color="#fff" />
                  ) : (
                    <Text style={{ fontSize: 14, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                      ✓ Accepter
                    </Text>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function AvailableOrdersScreen() {
  const insets = useSafeAreaInsets();
  const { isOnline } = useDriverStore();
  const [acceptingId, setAcceptingId] = useState<string | null>(null);
  const [rejectingId, setRejectingId] = useState<string | null>(null);

  const { data: orders, isLoading, refetch, isRefetching } = useAvailableOrders(isOnline);
  const acceptMutation = useAcceptOrder();
  const rejectMutation = useRejectOrder();

  const handleAccept = async (order: DriverOrder) => {
    setAcceptingId(order.id);
    try {
      await acceptMutation.mutateAsync(order.id);
      router.push('/(driver)/active-order');
    } finally {
      setAcceptingId(null);
    }
  };

  const handleReject = async (order: DriverOrder) => {
    setRejectingId(order.id);
    try {
      await rejectMutation.mutateAsync(order.id);
    } finally {
      setRejectingId(null);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 16,
        paddingBottom: 16,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.06)',
      }}>
        <Text style={{ fontSize: 26, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.8 }}>
          Commandes
        </Text>
        <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginTop: 4 }}>
          {isOnline
            ? `${orders?.length ?? 0} commande(s) disponible(s) près de vous`
            : 'Passez en ligne pour recevoir des commandes'}
        </Text>
      </View>

      {!isOnline ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 }}>
          <Text style={{ fontSize: 48, marginBottom: 20 }}>⚫</Text>
          <Text style={{ fontSize: 20, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 12 }}>
            Vous êtes hors ligne
          </Text>
          <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 }}>
            Activez le mode en ligne depuis le tableau de bord pour commencer à recevoir des commandes.
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/(driver)/dashboard')}
            style={{ marginTop: 24 }}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#22C55E', '#16A34A']}
              style={{
                paddingHorizontal: 28, paddingVertical: 14,
                borderRadius: RADIUS.xl,
                shadowColor: '#22C55E', shadowOffset: { width: 0, height: 6 },
                shadowOpacity: 0.35, shadowRadius: 12, elevation: 8,
              }}
            >
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                Aller au tableau de bord
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : isLoading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.brandRed} />
          <Text style={{ marginTop: 16, fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
            Recherche de commandes...
          </Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: 20,
            paddingBottom: insets.bottom + 100,
            flexGrow: 1,
          }}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={refetch}
              tintColor={COLORS.brandRed}
            />
          }
          ListEmptyComponent={() => (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 }}>
              <Text style={{ fontSize: 48, marginBottom: 20 }}>🔍</Text>
              <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 12 }}>
                Pas de commandes pour le moment
              </Text>
              <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 }}>
                Les nouvelles commandes apparaîtront ici automatiquement. Restez en ligne !
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              onAccept={() => handleAccept(item)}
              onReject={() => handleReject(item)}
              accepting={acceptingId === item.id}
              rejecting={rejectingId === item.id}
            />
          )}
        />
      )}
    </View>
  );
}
