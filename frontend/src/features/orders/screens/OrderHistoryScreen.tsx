import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS } from '@/theme';
import { Badge } from '@/components/ui';
import { MOCK_ACTIVE_ORDERS, MOCK_ORDER_HISTORY } from '@/lib/mock-data';
import { formatDateTime } from '@/utils';

const STATUS_CONFIG: Record<string, { label: string; variant: 'success' | 'warning' | 'info' | 'danger' | 'default' }> = {
  PENDING:   { label: 'En attente', variant: 'warning' },
  CONFIRMED: { label: 'Confirmée', variant: 'info' },
  PREPARING: { label: 'En préparation', variant: 'info' },
  READY:     { label: 'Prête', variant: 'success' },
  DELIVERED: { label: 'Livrée', variant: 'success' },
  CANCELLED: { label: 'Annulée', variant: 'danger' },
};

export default function OrderHistoryScreen() {
  const insets = useSafeAreaInsets();
  const activeOrders = MOCK_ACTIVE_ORDERS;
  const history = MOCK_ORDER_HISTORY;

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ height: insets.top }} />
      <FadeInView index={0} style={{ paddingHorizontal: 20, paddingVertical: 16 }}>
        <Text style={{ fontSize: 28, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.8 }}>
          Commandes
        </Text>
      </FadeInView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}>

        {/* Active orders */}
        {activeOrders.length > 0 && (
          <FadeInView index={1} style={{ marginBottom: 32 }}>
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
              En cours
            </Text>
            {activeOrders.map((order) => {
              const sc = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.PENDING;
              return (
                <TouchableOpacity
                  key={order.id}
                  onPress={() => router.push(`/order/${order.id}/tracking`)}
                  activeOpacity={0.88}
                  style={{
                    backgroundColor: COLORS.bgCard,
                    borderRadius: RADIUS['2xl'], padding: 18,
                    borderWidth: 2, borderColor: 'rgba(232,52,28,0.30)',
                    marginBottom: 12,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <View>
                      <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.2 }}>
                        {order.restaurantName}
                      </Text>
                      <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', marginTop: 2 }}>
                        {order.orderNumber}
                      </Text>
                    </View>
                    <Badge label={sc.label} variant={sc.variant} dot />
                  </View>
                  <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: 12 }} />
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                      {order.items.length} article{order.items.length > 1 ? 's' : ''}
                      {order.estimatedTime ? ` · ~${order.estimatedTime} min` : ''}
                    </Text>
                    <Text style={{ fontSize: 16, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
                      {order.total.toFixed(2)} €
                    </Text>
                  </View>
                  <View style={{ marginTop: 12, flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity
                      onPress={() => router.push(`/order/${order.id}/tracking`)}
                      style={{
                        flex: 1, height: 40, borderRadius: 14,
                        backgroundColor: COLORS.brandRed,
                        alignItems: 'center', justifyContent: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 13, fontFamily: 'Outfit_700Bold', color: '#fff' }}>Suivre</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              );
            })}
          </FadeInView>
        )}

        {/* History */}
        <FadeInView index={2}>
        <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
          Historique
        </Text>
        {history.map((order) => {
          const sc = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.PENDING;
          return (
            <TouchableOpacity
              key={order.id}
              activeOpacity={0.88}
              style={{
                backgroundColor: COLORS.bgCard,
                borderRadius: RADIUS['2xl'], padding: 16,
                borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
                marginBottom: 10,
                flexDirection: 'row', alignItems: 'center', gap: 14,
              }}
            >
              <View style={{
                width: 44, height: 44, borderRadius: 22,
                backgroundColor: order.status === 'DELIVERED' ? 'rgba(34,197,94,0.12)' : 'rgba(239,68,68,0.12)',
                alignItems: 'center', justifyContent: 'center',
              }}>
                <Text style={{ fontSize: 20 }}>
                  {order.status === 'DELIVERED' ? '✓' : '✕'}
                </Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 14, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 2 }}>
                  {order.restaurantName}
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                  {order.itemCount} article{order.itemCount > 1 ? 's' : ''} · {formatDateTime(order.createdAt)}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 4 }}>
                <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                  {order.total.toFixed(2)} €
                </Text>
                <Badge label={sc.label} variant={sc.variant} size="sm" />
              </View>
            </TouchableOpacity>
          );
        })}

        {history.length === 0 && activeOrders.length === 0 && (
          <FadeInView index={1}>
          <View style={{ alignItems: 'center', paddingVertical: 60 }}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>📦</Text>
            <Text style={{ fontSize: 18, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 8 }}>
              Aucune commande
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', textAlign: 'center' }}>
              Vos commandes apparaîtront ici.
            </Text>
          </View>
          </FadeInView>
        )}
        </FadeInView>
      </ScrollView>
    </View>
  );
}
