import { useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Linking, ActivityIndicator,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { useDriverStore } from '@/store/driver.store';
import { useUpdateOrderStatus } from '../hooks/useDriverOrders';
import { COLORS, RADIUS } from '@/theme';
import {
  ORDER_STATUS_CONFIG, STATUS_FLOW, NEXT_STATUS_ACTION, type OrderStatus,
} from '../types';

function StatusStep({ status, current, index }: {
  status: OrderStatus;
  current: OrderStatus;
  index: number;
}) {
  const cfg = ORDER_STATUS_CONFIG[status];
  const currentStep = ORDER_STATUS_CONFIG[current]?.step ?? 0;
  const isDone = cfg.step < currentStep;
  const isActive = cfg.step === currentStep;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
      <View style={{ alignItems: 'center' }}>
        <View style={{
          width: 28, height: 28, borderRadius: 14,
          backgroundColor: isDone
            ? COLORS.brandGreen
            : isActive
              ? cfg.color
              : 'rgba(255,255,255,0.08)',
          alignItems: 'center', justifyContent: 'center',
          borderWidth: isActive ? 2 : 0,
          borderColor: isActive ? cfg.color : 'transparent',
        }}>
          {isDone ? (
            <Text style={{ fontSize: 13, color: '#fff' }}>✓</Text>
          ) : isActive ? (
            <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: cfg.color }} />
          ) : (
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.2)' }} />
          )}
        </View>
        {index < STATUS_FLOW.length - 1 && (
          <View style={{
            width: 2, height: 28,
            backgroundColor: isDone ? COLORS.brandGreen : 'rgba(255,255,255,0.08)',
            marginTop: 4,
          }} />
        )}
      </View>
      <View style={{ paddingTop: 4, flex: 1 }}>
        <Text style={{
          fontSize: 13,
          fontFamily: isActive ? 'Outfit_700Bold' : 'Outfit_400Regular',
          color: isDone
            ? COLORS.brandGreen
            : isActive
              ? cfg.color
              : COLORS.textTertiary,
          marginBottom: index < STATUS_FLOW.length - 1 ? 24 : 0,
        }}>
          {cfg.label}
        </Text>
      </View>
    </View>
  );
}

export default function ActiveOrderScreen() {
  const insets = useSafeAreaInsets();
  const { activeOrder } = useDriverStore();
  const updateStatus = useUpdateOrderStatus();
  const [updating, setUpdating] = useState(false);

  const handleCall = useCallback(() => {
    if (activeOrder?.customerPhone) {
      Linking.openURL(`tel:${activeOrder.customerPhone}`);
    }
  }, [activeOrder?.customerPhone]);

  const handleNavigate = useCallback(() => {
    if (!activeOrder) return;
    const isCollecting = activeOrder.status === 'ACCEPTED' || activeOrder.status === 'PREPARING';
    const loc = isCollecting
      ? activeOrder.restaurantLocation
      : activeOrder.deliveryLocation;
    const label = isCollecting ? activeOrder.restaurantAddress : activeOrder.deliveryAddress;
    const url = `https://maps.google.com/?q=${loc.latitude},${loc.longitude}`;
    Linking.openURL(url);
  }, [activeOrder]);

  const handleNextStatus = useCallback(async () => {
    if (!activeOrder) return;
    const action = NEXT_STATUS_ACTION[activeOrder.status];
    if (!action) return;
    setUpdating(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    try {
      await updateStatus.mutateAsync({ orderId: activeOrder.id, status: action.next });
      if (action.next === 'DELIVERED') {
        router.replace('/(driver)/dashboard');
      }
    } finally {
      setUpdating(false);
    }
  }, [activeOrder, updateStatus]);

  if (!activeOrder) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 }}>
        <Text style={{ fontSize: 48, marginBottom: 20 }}>📭</Text>
        <Text style={{ fontSize: 20, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 12 }}>
          Pas de commande active
        </Text>
        <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, textAlign: 'center' }}>
          Acceptez une commande pour commencer une livraison.
        </Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 24 }}>
          <Text style={{ fontSize: 15, fontFamily: 'Outfit_600SemiBold', color: COLORS.brandRed }}>
            ← Retour
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const statusCfg = ORDER_STATUS_CONFIG[activeOrder.status];
  const nextAction = NEXT_STATUS_ACTION[activeOrder.status];
  const isCollecting = activeOrder.status === 'ACCEPTED' || activeOrder.status === 'PREPARING';

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Header */}
      <LinearGradient
        colors={[statusCfg.bg, 'transparent']}
        style={{
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 20,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 36, height: 36, borderRadius: 18,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 16, color: COLORS.textPrimary }}>←</Text>
          </TouchableOpacity>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
              Commande
            </Text>
            <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
              {activeOrder.orderNumber}
            </Text>
          </View>
          <View style={{
            backgroundColor: statusCfg.bg,
            paddingHorizontal: 10, paddingVertical: 5,
            borderRadius: RADIUS.pill,
            borderWidth: 1, borderColor: statusCfg.color + '50',
          }}>
            <Text style={{ fontSize: 11, fontFamily: 'Outfit_700Bold', color: statusCfg.color }}>
              {statusCfg.label}
            </Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 120 }}
      >
        {/* Status progress */}
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={{
            backgroundColor: COLORS.bgCard,
            borderRadius: RADIUS['2xl'],
            padding: 20,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.07)',
          }}>
            <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 20 }}>
              Progression
            </Text>
            {STATUS_FLOW.map((status, index) => (
              <StatusStep
                key={status}
                status={status}
                current={activeOrder.status}
                index={index}
              />
            ))}
          </View>
        </Animated.View>

        {/* Destination card */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)}>
          <View style={{
            backgroundColor: COLORS.bgCard,
            borderRadius: RADIUS['2xl'],
            padding: 20,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.07)',
          }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={{ fontSize: 11, fontFamily: 'Outfit_500Medium', color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
                  {isCollecting ? 'Collecte chez' : 'Livraison à'}
                </Text>
                <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 4 }}>
                  {isCollecting ? activeOrder.restaurantName : activeOrder.customerName}
                </Text>
                <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, lineHeight: 18 }}>
                  {isCollecting ? activeOrder.restaurantAddress : activeOrder.deliveryAddress}
                </Text>
              </View>
              <TouchableOpacity
                onPress={handleNavigate}
                style={{
                  width: 48, height: 48, borderRadius: 14,
                  backgroundColor: 'rgba(59,130,246,0.15)',
                  borderWidth: 1, borderColor: 'rgba(59,130,246,0.3)',
                  alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 22 }}>🗺</Text>
              </TouchableOpacity>
            </View>

            {!isCollecting && (
              <TouchableOpacity
                onPress={handleCall}
                style={{
                  marginTop: 14,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 10,
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  borderRadius: RADIUS.lg,
                  padding: 12,
                }}
              >
                <Text style={{ fontSize: 18 }}>📞</Text>
                <View>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                    Appeler le client
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
                    {activeOrder.customerPhone}
                  </Text>
                </View>
              </TouchableOpacity>
            )}
          </View>
        </Animated.View>

        {/* Order items */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <View style={{
            backgroundColor: COLORS.bgCard,
            borderRadius: RADIUS['2xl'],
            padding: 20,
            marginBottom: 16,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.07)',
          }}>
            <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16 }}>
              Articles ({activeOrder.items.length})
            </Text>
            <View style={{ gap: 10 }}>
              {activeOrder.items.map((item) => (
                <View key={item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                    <View style={{
                      width: 24, height: 24, borderRadius: 8,
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Text style={{ fontSize: 11, fontFamily: 'Outfit_700Bold', color: COLORS.textSecondary }}>
                        {item.quantity}
                      </Text>
                    </View>
                    <Text style={{ fontSize: 14, fontFamily: 'Outfit_500Medium', color: COLORS.textPrimary }}>
                      {item.name}
                    </Text>
                  </View>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary }}>
                    {(item.price * item.quantity).toFixed(2)}€
                  </Text>
                </View>
              ))}
            </View>
            <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 14 }} />
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                Total commande
              </Text>
              <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                {activeOrder.total.toFixed(2)}€
              </Text>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                Votre gain
              </Text>
              <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.brandGreen }}>
                +{activeOrder.driverEarning.toFixed(2)}€
              </Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Action button */}
      {nextAction && (
        <View style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          paddingHorizontal: 20, paddingBottom: insets.bottom + 16, paddingTop: 12,
          backgroundColor: COLORS.bg,
          borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.06)',
        }}>
          <TouchableOpacity
            onPress={handleNextStatus}
            disabled={updating}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={activeOrder.status === 'ON_THE_WAY' ? ['#22C55E', '#16A34A'] : ['#E8341C', '#FF7A35']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                height: 58, borderRadius: RADIUS.xl,
                alignItems: 'center', justifyContent: 'center',
                opacity: updating ? 0.7 : 1,
                shadowColor: activeOrder.status === 'ON_THE_WAY' ? '#22C55E' : '#E8341C',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
              }}
            >
              {updating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.2 }}>
                  {nextAction.label}
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
