import { useEffect, useRef, useState, useCallback } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Dimensions,
  Linking, ActivityIndicator,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
  withRepeat, withSequence, runOnJS,
} from 'react-native-reanimated';
import {
  PanGestureHandler, type PanGestureHandlerGestureEvent,
} from 'react-native-gesture-handler';
import { COLORS, RADIUS } from '@/theme';
import { MOCK_ACTIVE_ORDERS } from '@/lib/mock-data';
import { useTrackingSocket } from '@/features/tracking/hooks/useTrackingSocket';
import { TRACKING_STEPS, type TrackingStatus } from '@/features/tracking/types';
import { TrackingMap } from '@/features/tracking/components/TrackingMap';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Bottom sheet heights
const SHEET_PEEK = 260;       // collapsed — shows ETA + driver
const SHEET_MID = 440;        // default — shows status timeline
const SHEET_MAX = SCREEN_HEIGHT * 0.75; // fully expanded

const MAP_STYLE = 'mapbox://styles/mapbox/dark-v11';

// ─── Sub-components ──────────────────────────────────────────────────────────

function PulsingDot({ color = '#22C55E' }: { color?: string }) {
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(withTiming(0.3, { duration: 700 }), withTiming(1, { duration: 700 })),
      -1, true,
    );
    scale.value = withRepeat(
      withSequence(withTiming(1.4, { duration: 700 }), withTiming(1, { duration: 700 })),
      -1, true,
    );
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: color,
  }));

  return <Animated.View style={style} />;
}

function ETABadge({ minutes, status }: { minutes: number | null; status: TrackingStatus }) {
  if (status === 'DELIVERED') {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ fontSize: 32 }}>🎉</Text>
        <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.brandGreen, letterSpacing: -0.8 }}>
          Livré !
        </Text>
      </View>
    );
  }

  return (
    <View>
      {minutes !== null ? (
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4 }}>
          <Text style={{ fontSize: 48, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -2, lineHeight: 52 }}>
            {Math.max(0, minutes)}
          </Text>
          <Text style={{ fontSize: 18, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginBottom: 8 }}>
            min
          </Text>
        </View>
      ) : (
        <ActivityIndicator color={COLORS.textSecondary} />
      )}
      <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
        Temps estimé d'arrivée
      </Text>
    </View>
  );
}

function DriverCard({ driverInfo, onCall }: {
  driverInfo: NonNullable<ReturnType<typeof useTrackingSocket>['driverInfo']>;
  onCall: () => void;
}) {
  const vehicleIcon =
    driverInfo.vehicleType === 'BIKE' ? '🚲' :
    driverInfo.vehicleType === 'CAR' ? '🚗' : '🛵';

  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        {/* Avatar */}
        <LinearGradient
          colors={['#E8341C', '#FF7A35']}
          style={{
            width: 48, height: 48, borderRadius: 14,
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 22 }}>{vehicleIcon}</Text>
        </LinearGradient>

        <View>
          <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.3 }}>
            {driverInfo.name}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <Text style={{ fontSize: 13 }}>⭐</Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_500Medium', color: COLORS.textSecondary }}>
              {driverInfo.rating.toFixed(1)}
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.textTertiary }}>·</Text>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
              {driverInfo.vehiclePlate}
            </Text>
          </View>
        </View>
      </View>

      {/* Call button */}
      <TouchableOpacity
        onPress={onCall}
        style={{
          width: 44, height: 44, borderRadius: 13,
          backgroundColor: 'rgba(34,197,94,0.15)',
          borderWidth: 1, borderColor: 'rgba(34,197,94,0.3)',
          alignItems: 'center', justifyContent: 'center',
        }}
        activeOpacity={0.8}
      >
        <Text style={{ fontSize: 20 }}>📞</Text>
      </TouchableOpacity>
    </View>
  );
}

function StatusTimeline({ currentStatus }: { currentStatus: TrackingStatus }) {
  const currentIndex = TRACKING_STEPS.findIndex((s) => s.id === currentStatus);

  return (
    <View style={{ gap: 0 }}>
      {TRACKING_STEPS.map((step, idx) => {
        const isDone = idx < currentIndex;
        const isActive = idx === currentIndex;
        const isPending = idx > currentIndex;
        const isLast = idx === TRACKING_STEPS.length - 1;

        return (
          <View key={step.id} style={{ flexDirection: 'row', gap: 14 }}>
            {/* Timeline track */}
            <View style={{ alignItems: 'center', width: 28 }}>
              <View style={{
                width: 28, height: 28, borderRadius: 14,
                backgroundColor: isDone
                  ? COLORS.brandGreen
                  : isActive
                    ? COLORS.brandRed
                    : 'rgba(255,255,255,0.07)',
                alignItems: 'center', justifyContent: 'center',
                borderWidth: isActive ? 2 : 0,
                borderColor: 'rgba(232,52,28,0.35)',
              }}>
                {isDone ? (
                  <Text style={{ fontSize: 12, color: '#fff' }}>✓</Text>
                ) : isActive ? (
                  <PulsingDot color={COLORS.brandRed} />
                ) : (
                  <Text style={{ fontSize: 13, opacity: 0.4 }}>{step.icon}</Text>
                )}
              </View>
              {!isLast && (
                <View style={{
                  width: 2, flex: 1, minHeight: 24,
                  backgroundColor: isDone ? COLORS.brandGreen : 'rgba(255,255,255,0.07)',
                  marginVertical: 3,
                }} />
              )}
            </View>

            {/* Content */}
            <View style={{
              flex: 1,
              paddingBottom: !isLast ? 16 : 0,
              paddingTop: 4,
            }}>
              <Text style={{
                fontSize: 14,
                fontFamily: isActive ? 'Outfit_700Bold' : 'Outfit_500Medium',
                color: isDone
                  ? COLORS.brandGreen
                  : isActive
                    ? COLORS.textPrimary
                    : COLORS.textTertiary,
                marginBottom: isActive ? 3 : 0,
              }}>
                {step.label}
              </Text>
              {isActive && (
                <Text style={{ fontSize: 12, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, lineHeight: 18 }}>
                  {step.description}
                </Text>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
}

// ─── Map markers as React components (PointAnnotation children) ──────────────

// ─── Main Screen ─────────────────────────────────────────────────────────────

export default function OrderTrackingScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const insets = useSafeAreaInsets();
  const order = MOCK_ACTIVE_ORDERS[0]; // TODO: fetch real order by orderId

  const {
    isConnected, status, driverLocation, driverInfo,
    etaMinutes, routeGeometry, restaurantLocation, customerLocation,
  } = useTrackingSocket(orderId ?? 'mock');

  // Bottom sheet animation
  const sheetY = useSharedValue(SCREEN_HEIGHT - SHEET_MID - insets.bottom);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const prevDragY = useRef(0);

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetY.value }],
  }));

  const collapseSheet = useCallback(() => {
    sheetY.value = withSpring(SCREEN_HEIGHT - SHEET_MID - insets.bottom, {
      stiffness: 300, damping: 30,
    });
    runOnJS(setSheetExpanded)(false);
  }, [insets.bottom]);

  const expandSheet = useCallback(() => {
    sheetY.value = withSpring(SCREEN_HEIGHT - SHEET_MAX - insets.bottom, {
      stiffness: 300, damping: 30,
    });
    runOnJS(setSheetExpanded)(true);
  }, [insets.bottom]);

  const peekSheet = useCallback(() => {
    sheetY.value = withSpring(SCREEN_HEIGHT - SHEET_PEEK - insets.bottom, {
      stiffness: 300, damping: 30,
    });
    runOnJS(setSheetExpanded)(false);
  }, [insets.bottom]);

  // Drag gesture on handle
  const onGestureEvent = useCallback((event: PanGestureHandlerGestureEvent) => {
    const { translationY } = event.nativeEvent;
    const current = SCREEN_HEIGHT - SHEET_MID - insets.bottom;
    const next = Math.max(
      SCREEN_HEIGHT - SHEET_MAX - insets.bottom,
      Math.min(SCREEN_HEIGHT - SHEET_PEEK - insets.bottom, current + translationY),
    );
    sheetY.value = next;
  }, [insets.bottom]);

  const onHandlerStateChange = useCallback((event: PanGestureHandlerGestureEvent) => {
    const { translationY, velocityY, state } = event.nativeEvent;
    if (state === 5) { // END
      if (velocityY < -500 || translationY < -60) {
        expandSheet();
      } else if (velocityY > 500 || translationY > 60) {
        peekSheet();
      } else {
        collapseSheet();
      }
    }
  }, [expandSheet, peekSheet, collapseSheet]);

  // Map camera center — follow driver when available, else show midpoint
  const mapCenter = driverLocation
    ? [driverLocation.longitude, driverLocation.latitude]
    : [(restaurantLocation.longitude + customerLocation.longitude) / 2,
       (restaurantLocation.latitude + customerLocation.latitude) / 2];

  const mapZoom = driverLocation ? 15 : 13;

  const handleCallDriver = () => {
    if (driverInfo?.phone) Linking.openURL(`tel:${driverInfo.phone}`);
  };

  const stepConfig = TRACKING_STEPS.find((s) => s.id === status);
  const showDriver = stepConfig?.showDriver ?? false;
  const isDelivered = status === 'DELIVERED';

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>

      {/* ── Map (full-screen background) ─────────────────────────────────── */}
      <TrackingMap
        mapCenter={mapCenter as [number, number]}
        mapZoom={mapZoom}
        routeGeometry={routeGeometry}
        driverLocation={driverLocation}
        restaurantLocation={restaurantLocation}
        customerLocation={customerLocation}
        showDriver={showDriver}
        isDelivered={isDelivered}
        status={status}
        statusLabel={stepConfig?.label}
      />

      {/* ── Top overlay bar ──────────────────────────────────────────────── */}
      <View style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        paddingTop: insets.top + 8,
        paddingHorizontal: 16, paddingBottom: 12,
      }}>
        <LinearGradient
          colors={['rgba(9,9,14,0.9)', 'transparent']}
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: -20,
          }}
          pointerEvents="none"
        />
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(9,9,14,0.75)',
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18, color: COLORS.textPrimary }}>←</Text>
          </TouchableOpacity>

          <View style={{
            backgroundColor: 'rgba(9,9,14,0.80)',
            borderRadius: RADIUS.pill,
            paddingHorizontal: 14, paddingVertical: 8,
            borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)',
            flexDirection: 'row', alignItems: 'center', gap: 8,
          }}>
            <PulsingDot color={isConnected ? '#22C55E' : '#EF4444'} />
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
              {order?.orderNumber ?? orderId}
            </Text>
          </View>

          {/* Status pill */}
          <View style={{
            backgroundColor: 'rgba(9,9,14,0.80)',
            borderRadius: RADIUS.pill,
            paddingHorizontal: 12, paddingVertical: 8,
            borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)',
          }}>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
              {stepConfig?.icon} {stepConfig?.label}
            </Text>
          </View>
        </View>
      </View>

      {/* ── Bottom sheet ─────────────────────────────────────────────────── */}
      <Animated.View
        style={[
          {
            position: 'absolute', left: 0, right: 0,
            height: SHEET_MAX + 60,
            backgroundColor: COLORS.bgCard,
            borderTopLeftRadius: 28, borderTopRightRadius: 28,
            borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)',
            shadowColor: '#000',
            shadowOffset: { width: 0, height: -8 },
            shadowOpacity: 0.5, shadowRadius: 24, elevation: 20,
          },
          sheetStyle,
        ]}
      >
        {/* Drag handle */}
        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
        >
          <Animated.View style={{ alignItems: 'center', paddingTop: 12, paddingBottom: 8 }}>
            <View style={{
              width: 36, height: 4, borderRadius: 2,
              backgroundColor: 'rgba(255,255,255,0.2)',
            }} />
          </Animated.View>
        </PanGestureHandler>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingBottom: insets.bottom + 28,
          }}
          bounces={false}
        >
          {/* ETA + live dot row */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            marginBottom: 20,
          }}>
            <ETABadge minutes={etaMinutes} status={status} />
            {!isDelivered && (
              <View style={{
                backgroundColor: 'rgba(34,197,94,0.12)',
                borderRadius: RADIUS.pill,
                paddingHorizontal: 12, paddingVertical: 7,
                flexDirection: 'row', alignItems: 'center', gap: 6,
                marginTop: 8,
              }}>
                <PulsingDot color="#22C55E" />
                <Text style={{ fontSize: 11, fontFamily: 'Outfit_600SemiBold', color: '#22C55E' }}>
                  EN DIRECT
                </Text>
              </View>
            )}
          </View>

          {/* Driver info card (shown once assigned) */}
          {driverInfo && !isDelivered && (
            <>
              <View style={{
                height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: 16,
              }} />
              <DriverCard driverInfo={driverInfo} onCall={handleCallDriver} />
            </>
          )}

          {/* Divider */}
          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: 20 }} />

          {/* Status timeline */}
          <Text style={{
            fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary,
            textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 16,
          }}>
            Progression
          </Text>
          <StatusTimeline currentStatus={status} />

          {/* Delivery address */}
          <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 20 }} />
          <View style={{
            backgroundColor: COLORS.bgElevated,
            borderRadius: RADIUS.xl,
            padding: 14,
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: 12,
            borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
          }}>
            <Text style={{ fontSize: 18, marginTop: 1 }}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 11, fontFamily: 'Outfit_500Medium', color: COLORS.textTertiary, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 3 }}>
                Adresse de livraison
              </Text>
              <Text style={{ fontSize: 14, fontFamily: 'Outfit_500Medium', color: COLORS.textPrimary, lineHeight: 20 }}>
                45 Avenue des Champs-Élysées, 75008 Paris
              </Text>
            </View>
          </View>

          {/* Order summary */}
          <View style={{ marginTop: 20 }}>
            <Text style={{
              fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary,
              textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 14,
            }}>
              Votre commande
            </Text>
            <View style={{
              backgroundColor: COLORS.bgElevated,
              borderRadius: RADIUS.xl,
              padding: 16,
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
            }}>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginBottom: 12 }}>
                {order?.restaurantName}
              </Text>
              {order?.items.map((item, i) => (
                <View key={i} style={{
                  flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8,
                }}>
                  <Text style={{ fontSize: 14, color: COLORS.textPrimary, fontFamily: 'Outfit_400Regular' }}>
                    {item.quantity}× {item.name}
                  </Text>
                  <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary }}>
                    {(item.price * item.quantity).toFixed(2)} €
                  </Text>
                </View>
              ))}
              <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginVertical: 12 }} />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>Total</Text>
                <Text style={{ fontSize: 16, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
                  {order?.total.toFixed(2)} €
                </Text>
              </View>
            </View>
          </View>

          {/* Delivered CTA */}
          {isDelivered && (
            <View style={{ marginTop: 24 }}>
              <LinearGradient
                colors={['rgba(34,197,94,0.15)', 'rgba(34,197,94,0.05)']}
                style={{
                  borderRadius: RADIUS['2xl'], padding: 20, alignItems: 'center',
                  borderWidth: 1, borderColor: 'rgba(34,197,94,0.25)',
                }}
              >
                <Text style={{ fontSize: 40, marginBottom: 12 }}>🎉</Text>
                <Text style={{ fontSize: 20, fontFamily: 'Cormorant_700Bold', color: '#22C55E', letterSpacing: -0.5, marginBottom: 6 }}>
                  Commande livrée !
                </Text>
                <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, textAlign: 'center', marginBottom: 20, lineHeight: 20 }}>
                  Nous espérons que vous régalez. Bon appétit !
                </Text>
                <TouchableOpacity
                  onPress={() => router.replace('/(tabs)')}
                  style={{ borderRadius: RADIUS.xl, overflow: 'hidden', alignSelf: 'stretch' }}
                  activeOpacity={0.88}
                >
                  <LinearGradient
                    colors={['#E8341C', '#FF7A35']}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                    style={{
                      height: 52, alignItems: 'center', justifyContent: 'center',
                      shadowColor: '#E8341C', shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
                    }}
                  >
                    <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                      Commander à nouveau
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          )}
        </ScrollView>
      </Animated.View>
    </View>
  );
}
