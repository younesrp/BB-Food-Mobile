import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, RADIUS } from '@/theme';
import type { GeoCoordinate } from '@/features/tracking/types';

interface TrackingMapFallbackProps {
  restaurantLocation: GeoCoordinate;
  customerLocation: GeoCoordinate;
  driverLocation: GeoCoordinate | null;
  showDriver: boolean;
  isDelivered: boolean;
  statusLabel?: string;
}

function toPercent(
  point: GeoCoordinate,
  bounds: { minLat: number; maxLat: number; minLng: number; maxLng: number },
) {
  const latRange = bounds.maxLat - bounds.minLat || 0.01;
  const lngRange = bounds.maxLng - bounds.minLng || 0.01;
  return {
    left: `${((point.longitude - bounds.minLng) / lngRange) * 70 + 15}%`,
    top: `${(1 - (point.latitude - bounds.minLat) / latRange) * 55 + 18}%`,
  };
}

function MapPin({ emoji, color }: { emoji: string; color: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{
        width: 36, height: 36, borderRadius: 12,
        backgroundColor: color,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 2, borderColor: '#fff',
      }}>
        <Text style={{ fontSize: 18 }}>{emoji}</Text>
      </View>
    </View>
  );
}

export function TrackingMapFallback({
  restaurantLocation,
  customerLocation,
  driverLocation,
  showDriver,
  isDelivered,
  statusLabel,
}: TrackingMapFallbackProps) {
  const points = [restaurantLocation, customerLocation];
  if (driverLocation && showDriver) points.push(driverLocation);

  const bounds = {
    minLat: Math.min(...points.map((p) => p.latitude)) - 0.005,
    maxLat: Math.max(...points.map((p) => p.latitude)) + 0.005,
    minLng: Math.min(...points.map((p) => p.longitude)) - 0.005,
    maxLng: Math.max(...points.map((p) => p.longitude)) + 0.005,
  };

  const restaurantPos = toPercent(restaurantLocation, bounds);
  const customerPos = toPercent(customerLocation, bounds);
  const driverPos = driverLocation ? toPercent(driverLocation, bounds) : null;

  return (
    <View style={{ flex: 1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      <LinearGradient
        colors={['#0F1419', '#1A2332', '#0F1419']}
        style={{ flex: 1 }}
      >
        {/* Grid lines */}
        {[20, 40, 60, 80].map((pct) => (
          <View
            key={`h-${pct}`}
            style={{
              position: 'absolute', left: 0, right: 0, top: `${pct}%`,
              height: 1, backgroundColor: 'rgba(255,255,255,0.04)',
            }}
          />
        ))}
        {[20, 40, 60, 80].map((pct) => (
          <View
            key={`v-${pct}`}
            style={{
              position: 'absolute', top: 0, bottom: 0, left: `${pct}%`,
              width: 1, backgroundColor: 'rgba(255,255,255,0.04)',
            }}
          />
        ))}

        {/* Route line (simplified) */}
        <View style={{
          position: 'absolute',
          left: restaurantPos.left as `${number}%`,
          top: restaurantPos.top as `${number}%`,
          width: 120, height: 3,
          backgroundColor: 'rgba(232,52,28,0.35)',
          borderRadius: 2,
          transform: [{ rotate: '-25deg' }],
        }} />

        {/* Markers */}
        <View style={{
          position: 'absolute',
          left: restaurantPos.left as `${number}%`,
          top: restaurantPos.top as `${number}%`,
          marginLeft: -18,
          marginTop: -18,
        }}>
          <MapPin emoji="🍔" color={COLORS.brandOrange} />
        </View>
        <View style={{
          position: 'absolute',
          left: customerPos.left as `${number}%`,
          top: customerPos.top as `${number}%`,
          marginLeft: -18,
          marginTop: -18,
        }}>
          <MapPin emoji="🏠" color={COLORS.brandGreen} />
        </View>
        {driverPos && showDriver && !isDelivered && (
          <View style={{
            position: 'absolute',
            left: driverPos.left as `${number}%`,
            top: driverPos.top as `${number}%`,
            marginLeft: -22,
            marginTop: -22,
          }}>
            <View style={{
              width: 44, height: 44, borderRadius: 22,
              backgroundColor: COLORS.brandRed,
              borderWidth: 3, borderColor: '#fff',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 20 }}>🛵</Text>
            </View>
          </View>
        )}

        {/* Expo Go badge */}
        <View style={{
          position: 'absolute', bottom: 120, alignSelf: 'center',
          backgroundColor: 'rgba(9,9,14,0.75)',
          borderRadius: RADIUS.pill,
          paddingHorizontal: 14, paddingVertical: 8,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)',
        }}>
          <Text style={{ fontSize: 11, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
            {statusLabel ? `${statusLabel} · ` : ''}Aperçu carte (Expo Go)
          </Text>
        </View>
      </LinearGradient>
    </View>
  );
}
