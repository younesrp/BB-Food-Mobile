import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { Tabs, usePathname } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withTiming,
  interpolateColor,
} from 'react-native-reanimated';
import * as Haptics from '@/lib/haptics';
import { BlurView } from 'expo-blur';
import { COLORS, RADIUS } from '@/theme';
import { useCartStore } from '@/store/cart.store';

const { width } = Dimensions.get('window');

const TABS = [
  { name: 'index', icon: '🏠', label: 'Accueil', route: '/' },
  { name: 'explore', icon: '🔍', label: 'Explorer', route: '/explore' },
  { name: 'orders', icon: '📦', label: 'Commandes', route: '/orders' },
  { name: 'profile', icon: '👤', label: 'Profil', route: '/profile' },
];

function TabBarButton({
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
      <Animated.View style={[animStyle, { alignItems: 'center', gap: 4 }]}>
        {/* Icon container */}
        <View style={{ position: 'relative' }}>
          <Text style={{ fontSize: 22 }}>{icon}</Text>
          {/* Cart badge */}
          {badge !== undefined && badge > 0 && (
            <View style={{
              position: 'absolute', top: -4, right: -8,
              minWidth: 18, height: 18, borderRadius: 9,
              backgroundColor: COLORS.brandRed,
              alignItems: 'center', justifyContent: 'center',
              paddingHorizontal: 4,
            }}>
              <Text style={{ fontSize: 10, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
                {badge}
              </Text>
            </View>
          )}
        </View>
        <Text style={{
          fontSize: 10,
          fontFamily: active ? 'Outfit_700Bold' : 'Outfit_400Regular',
          color: active ? COLORS.brandRed : COLORS.textTertiary,
          letterSpacing: 0.2,
        }}>
          {label}
        </Text>
        {/* Active dot */}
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

// Custom tab bar component exported so Tabs can use it
export function CustomTabBar({ state, descriptors, navigation }: {
  state: any; descriptors: any; navigation: any;
}) {
  const insets = useSafeAreaInsets();
  const { totalItems } = useCartStore();
  const cartCount = totalItems();

  return (
    <View style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      paddingBottom: insets.bottom,
    }}>
      <View style={{
        marginHorizontal: 16, marginBottom: 8,
        borderRadius: 28, overflow: 'hidden',
        borderWidth: 1, borderColor: COLORS.borderDefault,
        backgroundColor: COLORS.bgElevated,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.30,
        shadowRadius: 20,
        elevation: 20,
      }}>
        <View style={{ flexDirection: 'row', paddingHorizontal: 8 }}>
          {state.routes.map((route: any, index: number) => {
            const tab = TABS[index];
            if (!tab) return null;
            const active = state.index === index;
            return (
              <TabBarButton
                key={route.key}
                icon={tab.icon}
                label={tab.label}
                active={active}
                badge={tab.name === 'orders' ? (cartCount > 0 ? cartCount : undefined) : undefined}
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

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="explore" />
      <Tabs.Screen name="orders" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
