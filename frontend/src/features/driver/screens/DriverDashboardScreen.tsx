import { useEffect } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Switch, Platform,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
} from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { useDriverStore } from '@/store/driver.store';
import { useDriverLocation } from '../hooks/useDriverLocation';
import { useDriverEarnings, useAvailableOrders } from '../hooks/useDriverOrders';
import { DriverService } from '../services/driver.service';
import { COLORS, RADIUS, SHADOW } from '@/theme';
import { ORDER_STATUS_CONFIG } from '../types';

function StatCard({ label, value, sub, color }: {
  label: string; value: string; sub?: string; color: string;
}) {
  return (
    <View style={{
      flex: 1,
      backgroundColor: COLORS.bgCard,
      borderRadius: RADIUS.xl,
      padding: 16,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.07)',
    }}>
      <Text style={{ fontSize: 11, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
        {label}
      </Text>
      <Text style={{ fontSize: 24, fontFamily: 'Cormorant_700Bold', color, letterSpacing: -1 }}>
        {value}
      </Text>
      {sub && (
        <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary, marginTop: 2 }}>
          {sub}
        </Text>
      )}
    </View>
  );
}

export default function DriverDashboardScreen() {
  const insets = useSafeAreaInsets();
  const { driver, isOnline, setOnline, activeOrder, todayEarnings } = useDriverStore();
  useDriverLocation();

  const { data: earnings } = useDriverEarnings();
  const { data: availableOrders } = useAvailableOrders(isOnline);

  const onlineScale = useSharedValue(isOnline ? 1 : 0.95);
  const onlineOpacity = useSharedValue(isOnline ? 1 : 0.7);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: onlineScale.value }],
    opacity: onlineOpacity.value,
  }));

  const handleToggleOnline = async () => {
    const next = !isOnline;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onlineScale.value = withSpring(next ? 1 : 0.95, { stiffness: 300 });
    onlineOpacity.value = withTiming(next ? 1 : 0.7, { duration: 300 });
    setOnline(next);
    await DriverService.setOnlineStatus(next);
  };

  const statusCfg = activeOrder ? ORDER_STATUS_CONFIG[activeOrder.status] : null;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Header */}
      <LinearGradient
        colors={['rgba(232,52,28,0.12)', 'transparent']}
        style={{ paddingTop: insets.top + 12, paddingBottom: 20, paddingHorizontal: 20 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginBottom: 2 }}>
              Bonjour 👋
            </Text>
            <Text style={{ fontSize: 22, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
              {driver?.fullName?.split(' ')[0] ?? 'Livreur'}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {/* Rating badge */}
            <View style={{
              flexDirection: 'row', alignItems: 'center', gap: 4,
              backgroundColor: 'rgba(201,169,110,0.15)',
              paddingHorizontal: 10, paddingVertical: 6, borderRadius: RADIUS.pill,
            }}>
              <Text style={{ fontSize: 14 }}>⭐</Text>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_700Bold', color: '#C9A96E' }}>
                {driver?.rating?.toFixed(1) ?? '4.8'}
              </Text>
            </View>
            {/* Avatar */}
            <View style={{
              width: 42, height: 42, borderRadius: 21,
              backgroundColor: COLORS.brandRed,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 18 }}>
                {driver?.vehicleType === 'BIKE' ? '🚲' : driver?.vehicleType === 'CAR' ? '🚗' : '🛵'}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}
      >
        {/* Online / Offline Toggle */}
        <Animated.View style={glowStyle}>
          <TouchableOpacity
            onPress={handleToggleOnline}
            activeOpacity={0.92}
          >
            <LinearGradient
              colors={isOnline ? ['#22C55E', '#16A34A'] : ['rgba(255,255,255,0.06)', 'rgba(255,255,255,0.03)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                borderRadius: RADIUS['2xl'],
                padding: 20,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 20,
                borderWidth: isOnline ? 0 : 1,
                borderColor: 'rgba(255,255,255,0.08)',
                ...(isOnline ? {
                  shadowColor: '#22C55E',
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.35,
                  shadowRadius: 20,
                  elevation: 10,
                } : {}),
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                <View style={{
                  width: 52, height: 52, borderRadius: 16,
                  backgroundColor: isOnline ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 26 }}>{isOnline ? '🟢' : '⚫'}</Text>
                </View>
                <View>
                  <Text style={{
                    fontSize: 18, fontFamily: 'Outfit_700Bold',
                    color: isOnline ? '#fff' : COLORS.textPrimary,
                    letterSpacing: -0.3,
                  }}>
                    {isOnline ? 'En ligne' : 'Hors ligne'}
                  </Text>
                  <Text style={{
                    fontSize: 12, fontFamily: 'Outfit_400Regular',
                    color: isOnline ? 'rgba(255,255,255,0.75)' : COLORS.textSecondary,
                    marginTop: 2,
                  }}>
                    {isOnline
                      ? `${availableOrders?.length ?? 0} commande(s) disponible(s)`
                      : 'Appuyez pour recevoir des commandes'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isOnline}
                onValueChange={handleToggleOnline}
                trackColor={{ false: 'rgba(255,255,255,0.12)', true: 'rgba(255,255,255,0.3)' }}
                thumbColor={isOnline ? '#fff' : 'rgba(255,255,255,0.4)'}
                ios_backgroundColor="rgba(255,255,255,0.12)"
              />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Active order banner */}
        {activeOrder && statusCfg && (
          <TouchableOpacity
            onPress={() => router.push('/(driver)/active-order')}
            activeOpacity={0.9}
            style={{ marginBottom: 20 }}
          >
            <View style={{
              backgroundColor: statusCfg.bg,
              borderRadius: RADIUS['2xl'],
              padding: 18,
              borderWidth: 1,
              borderColor: statusCfg.color + '40',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <View style={{
                    width: 8, height: 8, borderRadius: 4,
                    backgroundColor: statusCfg.color,
                  }} />
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_600SemiBold', color: statusCfg.color, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                    Commande active
                  </Text>
                </View>
                <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 2 }}>
                  {activeOrder.orderNumber} — {activeOrder.restaurantName}
                </Text>
                <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
                  {statusCfg.label} • {activeOrder.customerName}
                </Text>
              </View>
              <Text style={{ fontSize: 22, marginLeft: 12 }}>›</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Today's stats */}
        <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Aujourd'hui
        </Text>
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
          <StatCard
            label="Gains"
            value={`${todayEarnings.toFixed(2)}€`}
            sub={`${earnings?.deliveriesToday ?? 0} livraisons`}
            color={COLORS.brandGreen}
          />
          <StatCard
            label="Cette semaine"
            value={`${earnings?.thisWeek?.toFixed(0) ?? '0'}€`}
            sub={`${earnings?.deliveriesThisWeek ?? 0} livraisons`}
            color={COLORS.brandOrange}
          />
        </View>

        {/* Avg per delivery */}
        <View style={{
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS.xl,
          padding: 16,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.07)',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}>
          <View>
            <Text style={{ fontSize: 11, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>
              Moy. par livraison
            </Text>
            <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.brandGold, letterSpacing: -0.8 }}>
              {earnings?.averagePerDelivery?.toFixed(2) ?? '0.00'}€
            </Text>
          </View>
          <Text style={{ fontSize: 32 }}>📊</Text>
        </View>

        {/* Quick actions */}
        <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Actions rapides
        </Text>
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <TouchableOpacity
            onPress={() => router.push('/(driver)/orders')}
            activeOpacity={0.85}
            style={{ flex: 1 }}
          >
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              alignItems: 'center',
              gap: 10,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <Text style={{ fontSize: 28 }}>📋</Text>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                Commandes
              </Text>
              {isOnline && (availableOrders?.length ?? 0) > 0 && (
                <View style={{
                  backgroundColor: COLORS.brandRed,
                  paddingHorizontal: 8, paddingVertical: 2,
                  borderRadius: RADIUS.pill,
                }}>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                    {availableOrders?.length} dispo
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(driver)/earnings')}
            activeOpacity={0.85}
            style={{ flex: 1 }}
          >
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              alignItems: 'center',
              gap: 10,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <Text style={{ fontSize: 28 }}>💰</Text>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                Gains
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => router.push('/(driver)/history')}
            activeOpacity={0.85}
            style={{ flex: 1 }}
          >
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              alignItems: 'center',
              gap: 10,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <Text style={{ fontSize: 28 }}>🕐</Text>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                Historique
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Vehicle info */}
        <View style={{
          marginTop: 20,
          backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS.xl,
          padding: 16,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.07)',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text style={{ fontSize: 28 }}>
              {driver?.vehicleType === 'BIKE' ? '🚲' : driver?.vehicleType === 'CAR' ? '🚗' : '🛵'}
            </Text>
            <View>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                {driver?.vehiclePlate ?? 'AB-123-CD'}
              </Text>
              <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
                {driver?.totalDeliveries ?? 0} livraisons au total
              </Text>
            </View>
          </View>
          {driver?.isVerified && (
            <View style={{
              backgroundColor: 'rgba(34,197,94,0.15)',
              paddingHorizontal: 10, paddingVertical: 4,
              borderRadius: RADIUS.pill,
            }}>
              <Text style={{ fontSize: 11, fontFamily: 'Outfit_600SemiBold', color: COLORS.brandGreen }}>
                ✓ Vérifié
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
