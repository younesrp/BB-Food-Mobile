import {
  View, Text, FlatList, ActivityIndicator, TouchableOpacity, RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useOrderHistory } from '../hooks/useDriverOrders';
import { COLORS, RADIUS } from '@/theme';
import { ORDER_STATUS_CONFIG } from '../types';
import type { DriverOrder } from '../types';

function HistoryCard({ order, index }: { order: DriverOrder; index: number }) {
  const statusCfg = ORDER_STATUS_CONFIG[order.status];
  const deliveryDate = order.deliveredAt
    ? new Date(order.deliveredAt).toLocaleDateString('fr-FR', {
        day: 'numeric', month: 'short', year: 'numeric',
      })
    : '—';
  const deliveryTime = order.deliveredAt
    ? new Date(order.deliveredAt).toLocaleTimeString('fr-FR', {
        hour: '2-digit', minute: '2-digit',
      })
    : '';

  return (
    <Animated.View entering={FadeInDown.delay(index * 70).duration(350)}>
      <View style={{
        backgroundColor: COLORS.bgCard,
        borderRadius: RADIUS.xl,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.07)',
      }}>
        {/* Top row */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <View>
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 2 }}>
              {order.orderNumber}
            </Text>
            <Text style={{ fontSize: 13, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
              {order.restaurantName}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: COLORS.brandGreen, marginBottom: 4 }}>
              +{order.driverEarning.toFixed(2)}€
            </Text>
            <View style={{
              backgroundColor: statusCfg.bg,
              paddingHorizontal: 8, paddingVertical: 3,
              borderRadius: RADIUS.pill,
            }}>
              <Text style={{ fontSize: 10, fontFamily: 'Outfit_600SemiBold', color: statusCfg.color }}>
                {statusCfg.label}
              </Text>
            </View>
          </View>
        </View>

        {/* Details */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingTop: 12,
          borderTopWidth: 1,
          borderTopColor: 'rgba(255,255,255,0.05)',
        }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 13 }}>📍</Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary }}>
              {order.distanceKm.toFixed(1)} km
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 13 }}>🛍</Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary }}>
              {order.items.length} article{order.items.length > 1 ? 's' : ''}
            </Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Text style={{ fontSize: 13 }}>🕐</Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textTertiary }}>
              {deliveryDate}{deliveryTime ? ` ${deliveryTime}` : ''}
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );
}

export default function DriverHistoryScreen() {
  const insets = useSafeAreaInsets();
  const { data: orders, isLoading, refetch, isRefetching } = useOrderHistory();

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
          Historique
        </Text>
        <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginTop: 4 }}>
          {orders?.length ?? 0} livraison(s) effectuée(s)
        </Text>
      </View>

      {isLoading ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color={COLORS.brandRed} />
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
              <Text style={{ fontSize: 48, marginBottom: 20 }}>📭</Text>
              <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 12 }}>
                Aucune livraison
              </Text>
              <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22 }}>
                Votre historique de livraisons apparaîtra ici.
              </Text>
            </View>
          )}
          renderItem={({ item, index }) => (
            <HistoryCard order={item} index={index} />
          )}
        />
      )}
    </View>
  );
}
