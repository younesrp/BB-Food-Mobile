import { View, Text, TouchableOpacity } from 'react-native';
import { Tabs, usePathname, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
} from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { COLORS } from '@/theme';
import { useDriverStore } from '@/store/driver.store';
import { useAvailableOrders } from '@/features/driver/hooks/useDriverOrders';

const TABS = [
  { name: 'dashboard', icon: '🏠', label: 'Accueil' },
  { name: 'orders', icon: '📋', label: 'Commandes' },
  { name: 'earnings', icon: '💰', label: 'Gains' },
  { name: 'history', icon: '🕐', label: 'Historique' },
  { name: 'profile', icon: '👤', label: 'Profil' },
];

function DriverTabButton({
  icon, label, active, onPress, badge,
}: {
  icon: string; label: string; active: boolean; onPress: () => void; badge?: number;
}) {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const handlePress = () => {
    scale.value = withSpring(0.88, { stiffness: 500, damping: 15 }, () => {
      scale.value = withSpring(1, { stiffness: 300, damping: 18 });
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={1}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 10 }}
    >
      <Animated.View style={[animStyle, { alignItems: 'center', gap: 3 }]}>
        <View style={{ position: 'relative' }}>
          <Text style={{ fontSize: 21 }}>{icon}</Text>
          {badge !== undefined && badge > 0 && (
            <View style={{
              position: 'absolute', top: -4, right: -8,
              minWidth: 17, height: 17, borderRadius: 9,
              backgroundColor: COLORS.brandRed,
              alignItems: 'center', justifyContent: 'center',
              paddingHorizontal: 3,
            }}>
              <Text style={{ fontSize: 9, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                {badge}
              </Text>
            </View>
          )}
        </View>
        <Text style={{
          fontSize: 9,
          fontFamily: active ? 'Outfit_700Bold' : 'Outfit_400Regular',
          color: active ? COLORS.brandRed : COLORS.textTertiary,
          letterSpacing: 0.2,
        }}>
          {label}
        </Text>
        {active && (
          <View style={{
            width: 4, height: 4, borderRadius: 2,
            backgroundColor: COLORS.brandRed,
          }} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

function DriverTabBar({ state, descriptors, navigation }: {
  state: any; descriptors: any; navigation: any;
}) {
  const insets = useSafeAreaInsets();
  const { isOnline } = useDriverStore();
  const { data: availableOrders } = useAvailableOrders(isOnline);
  const orderCount = availableOrders?.length ?? 0;

  return (
    <View style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      paddingBottom: insets.bottom,
    }}>
      <View style={{
        marginHorizontal: 16, marginBottom: 8,
        borderRadius: 28, overflow: 'hidden',
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.10)',
        backgroundColor: 'rgba(14,14,22,0.92)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.30,
        shadowRadius: 20,
        elevation: 20,
      }}>
        {/* Online indicator strip */}
        {isOnline && (
          <View style={{
            height: 2,
            backgroundColor: COLORS.brandGreen,
            marginHorizontal: 24,
            borderRadius: 1,
          }} />
        )}
        <View style={{ flexDirection: 'row', paddingHorizontal: 4 }}>
          {state.routes.map((route: any, index: number) => {
            const tab = TABS[index];
            if (!tab) return null;
            const active = state.index === index;
            return (
              <DriverTabButton
                key={route.key}
                icon={tab.icon}
                label={tab.label}
                active={active}
                badge={tab.name === 'orders' ? (orderCount > 0 ? orderCount : undefined) : undefined}
                onPress={() => {
                  const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
                  if (!active && !event.defaultPrevented) {
                    navigation.navigate(route.name, route.params);
                  }
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

export default function DriverLayout() {
  return (
    <Tabs
      tabBar={(props) => <DriverTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="orders" />
      <Tabs.Screen name="earnings" />
      <Tabs.Screen name="history" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
