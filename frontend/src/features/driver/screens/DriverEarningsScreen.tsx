import {
  View, Text, ScrollView, ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useDriverEarnings, useEarningHistory } from '../hooks/useDriverOrders';
import { COLORS, RADIUS } from '@/theme';
import type { EarningEntry } from '../types';

function EarningRow({ entry, index }: { entry: EarningEntry; index: number }) {
  const date = new Date(entry.deliveredAt);
  const timeStr = date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  const dateStr = date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

  return (
    <Animated.View entering={FadeInDown.delay(index * 60).duration(300)}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{
            width: 42, height: 42, borderRadius: 13,
            backgroundColor: 'rgba(34,197,94,0.12)',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 18 }}>📦</Text>
          </View>
          <View>
            <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
              {entry.orderNumber}
            </Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginTop: 2 }}>
              {entry.restaurantName} • {dateStr} à {timeStr}
            </Text>
          </View>
        </View>
        <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.brandGreen }}>
          +{entry.amount.toFixed(2)}€
        </Text>
      </View>
    </Animated.View>
  );
}

export default function DriverEarningsScreen() {
  const insets = useSafeAreaInsets();
  const { data: earnings, isLoading: earningsLoading } = useDriverEarnings();
  const { data: history, isLoading: historyLoading } = useEarningHistory();

  if (earningsLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={COLORS.brandRed} />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {/* Hero */}
        <LinearGradient
          colors={['rgba(34,197,94,0.15)', 'transparent']}
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 28,
            paddingHorizontal: 20,
          }}
        >
          <Text style={{ fontSize: 14, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary, marginBottom: 4 }}>
            Gains ce mois
          </Text>
          <Text style={{ fontSize: 48, fontFamily: 'Cormorant_700Bold', color: COLORS.brandGreen, letterSpacing: -2, marginBottom: 4 }}>
            {earnings?.thisMonth?.toFixed(2) ?? '0.00'}€
          </Text>
          <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
            Moy. {earnings?.averagePerDelivery?.toFixed(2) ?? '0.00'}€ / livraison
          </Text>
        </LinearGradient>

        {/* Period cards */}
        <View style={{ paddingHorizontal: 20, gap: 12, marginBottom: 28 }}>
          {/* Today */}
          <Animated.View entering={FadeInDown.duration(350)}>
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{
                  width: 44, height: 44, borderRadius: 13,
                  backgroundColor: 'rgba(34,197,94,0.12)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 20 }}>☀️</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                    Aujourd'hui
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary }}>
                    {earnings?.deliveriesToday ?? 0} livraison(s)
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: 20, fontFamily: 'Outfit_700Bold', color: COLORS.brandGreen }}>
                {earnings?.today?.toFixed(2) ?? '0.00'}€
              </Text>
            </View>
          </Animated.View>

          {/* This week */}
          <Animated.View entering={FadeInDown.delay(80).duration(350)}>
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{
                  width: 44, height: 44, borderRadius: 13,
                  backgroundColor: 'rgba(255,122,53,0.12)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 20 }}>📅</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
                    Cette semaine
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary }}>
                    {earnings?.deliveriesThisWeek ?? 0} livraison(s)
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: 20, fontFamily: 'Outfit_700Bold', color: COLORS.brandOrange }}>
                {earnings?.thisWeek?.toFixed(2) ?? '0.00'}€
              </Text>
            </View>
          </Animated.View>

          {/* Total */}
          <Animated.View entering={FadeInDown.delay(160).duration(350)}>
            <LinearGradient
              colors={['rgba(201,169,110,0.15)', 'rgba(201,169,110,0.05)']}
              style={{
                borderRadius: RADIUS.xl,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderWidth: 1,
                borderColor: 'rgba(201,169,110,0.2)',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <View style={{
                  width: 44, height: 44, borderRadius: 13,
                  backgroundColor: 'rgba(201,169,110,0.18)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 20 }}>🏆</Text>
                </View>
                <View>
                  <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: '#C9A96E' }}>
                    Total cumulé
                  </Text>
                  <Text style={{ fontSize: 11, fontFamily: 'Outfit_400Regular', color: 'rgba(201,169,110,0.6)' }}>
                    Depuis le début
                  </Text>
                </View>
              </View>
              <Text style={{ fontSize: 20, fontFamily: 'Outfit_700Bold', color: '#C9A96E' }}>
                {earnings?.total?.toFixed(2) ?? '0.00'}€
              </Text>
            </LinearGradient>
          </Animated.View>
        </View>

        {/* History */}
        <View style={{ paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16 }}>
            Historique des gains
          </Text>
          {historyLoading ? (
            <ActivityIndicator color={COLORS.brandRed} style={{ marginTop: 20 }} />
          ) : (
            <View>
              {(history ?? []).map((entry, i) => (
                <EarningRow key={entry.id} entry={entry} index={i} />
              ))}
              {(history ?? []).length === 0 && (
                <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary, textAlign: 'center', marginTop: 20 }}>
                  Aucun gain enregistré pour le moment.
                </Text>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
