import { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
  SectionList, FlatList,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useSharedValue, useAnimatedStyle, interpolate,
  Extrapolation, useAnimatedScrollHandler, withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { COLORS, RADIUS } from '@/theme';
import { Badge, RatingStars } from '@/components/ui';
import { useCartStore } from '@/store/cart.store';
import {
  MOCK_RESTAURANTS, MOCK_MENU_ITEMS, MOCK_CATEGORIES,
} from '@/lib/mock-data';
import { formatPrice } from '@/utils';

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = 280;
const HEADER_COLLAPSE = 60;

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

// ── Menu Item Row ─────────────────────────────────────────────────────────────
function MenuItemRow({ item, onAdd }: { item: typeof MOCK_MENU_ITEMS[0]; onAdd: () => void }) {
  const scale = useSharedValue(1);
  const btnScale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const btnAnim = useAnimatedStyle(() => ({ transform: [{ scale: btnScale.value }] }));

  return (
    <Animated.View style={[anim, {
      flexDirection: 'row', gap: 14,
      backgroundColor: COLORS.bgCard,
      borderRadius: RADIUS['2xl'],
      padding: 14,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.05)',
      marginBottom: 12,
    }]}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => router.push(`/restaurant/${item.restaurantId}/item/${item.id}`)}
        onPressIn={() => { scale.value = withSpring(0.98, { stiffness: 500 }); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        activeOpacity={1}
      >
        <View style={{ flex: 1, paddingRight: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 }}>
            {item.isPopular && <Badge label="🔥 Populaire" variant="brand" size="sm" />}
            {item.isHalal && <Badge label="Halal" variant="success" size="sm" />}
          </View>
          <Text style={{
            fontSize: 15, fontFamily: 'Outfit_700Bold',
            color: COLORS.textPrimary, marginBottom: 4, letterSpacing: -0.2,
          }}>
            {item.name}
          </Text>
          <Text
            numberOfLines={2}
            style={{
              fontSize: 12, color: COLORS.textSecondary,
              fontFamily: 'Outfit_400Regular', lineHeight: 17, marginBottom: 8,
            }}
          >
            {item.description}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 16, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
              {formatPrice(item.price)}
            </Text>
            {item.calories && (
              <Text style={{ fontSize: 11, color: COLORS.textTertiary, fontFamily: 'Outfit_400Regular' }}>
                {item.calories} kcal
              </Text>
            )}
          </View>
        </View>
      </TouchableOpacity>

      {/* Image + Add button */}
      <View style={{ position: 'relative' }}>
        <TouchableOpacity onPress={() => router.push(`/restaurant/${item.restaurantId}/item/${item.id}`)}>
          <Image
            source={{ uri: item.imageUrl }}
            style={{ width: 90, height: 90, borderRadius: RADIUS.xl }}
            contentFit="cover"
          />
        </TouchableOpacity>
        {/* Add button */}
        <Animated.View style={[btnAnim, {
          position: 'absolute', bottom: -8, right: -8,
        }]}>
          <TouchableOpacity
            onPress={() => {
              btnScale.value = withSpring(0.8, { stiffness: 600 }, () => {
                btnScale.value = withSpring(1.15, { stiffness: 300 }, () => {
                  btnScale.value = withSpring(1, { stiffness: 250 });
                });
              });
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              onAdd();
            }}
            activeOpacity={1}
            style={{
              width: 32, height: 32, borderRadius: 16,
              backgroundColor: COLORS.brandRed,
              alignItems: 'center', justifyContent: 'center',
              shadowColor: COLORS.brandRed,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.60,
              shadowRadius: 8,
              elevation: 6,
            }}
          >
            <Text style={{ fontSize: 18, color: '#fff', fontFamily: 'Outfit_700Bold', lineHeight: 20 }}>+</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

// ── Sticky Category Tabs ──────────────────────────────────────────────────────
function CategoryTabs({
  categories, active, onSelect,
}: {
  categories: string[]; active: string; onSelect: (c: string) => void;
}) {
  return (
    <ScrollView
      horizontal showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 20, gap: 8, paddingVertical: 12 }}
      style={{ backgroundColor: COLORS.bg }}
    >
      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onSelect(cat); }}
          style={{
            paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
            backgroundColor: active === cat ? COLORS.brandRed : 'rgba(255,255,255,0.07)',
            borderWidth: 1,
            borderColor: active === cat ? COLORS.brandRed : 'rgba(255,255,255,0.09)',
          }}
        >
          <Text style={{
            fontSize: 13, fontFamily: 'Outfit_600SemiBold',
            color: active === cat ? '#fff' : COLORS.textSecondary,
          }}>
            {cat}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// ── Main Restaurant Screen ────────────────────────────────────────────────────
export default function RestaurantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const restaurant = MOCK_RESTAURANTS.find((r) => r.id === id) ?? MOCK_RESTAURANTS[0];
  const items = MOCK_MENU_ITEMS.filter((m) => m.restaurantId === restaurant.id);
  const scrollY = useSharedValue(0);
  const [activeCategory, setActiveCategory] = useState(MOCK_CATEGORIES[0].name);
  const { addItem, totalItems } = useCartStore();
  const [cartCount, setCartCount] = useState(0);
  const cartBadge = useSharedValue(1);

  const categoryNames = [...new Set(items.map((i) => {
    const cat = MOCK_CATEGORIES.find((c) => c.id === i.categoryId);
    return cat?.name ?? 'Autres';
  }))];

  const scrollHandler = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  // Header animations
  const heroStyle = useAnimatedStyle(() => ({
    height: interpolate(scrollY.value, [0, HEADER_HEIGHT - HEADER_COLLAPSE], [HEADER_HEIGHT, HEADER_COLLAPSE], Extrapolation.CLAMP),
    opacity: interpolate(scrollY.value, [0, 100], [1, 0.3], Extrapolation.CLAMP),
  }));

  const navStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolate(scrollY.value, [100, 180], [0, 1], Extrapolation.CLAMP) === 1
      ? COLORS.bg
      : 'transparent',
  }));

  const handleAdd = (item: typeof MOCK_MENU_ITEMS[0]) => {
    addItem(
      {
        id: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        imageUrl: item.imageUrl,
        isAvailable: true,
        isPopular: item.isPopular,
        isHalal: item.isHalal,
        isVegetarian: false,
        supplementGroups: [],
      },
      restaurant.id,
      restaurant.name,
    );
    setCartCount((c) => c + 1);
    cartBadge.value = withSpring(1.3, { stiffness: 500 }, () => {
      cartBadge.value = withSpring(1, { stiffness: 300 });
    });
  };

  const cartBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: cartBadge.value }],
  }));

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Hero Header */}
      <Animated.View style={[heroStyle, { overflow: 'hidden', position: 'relative' }]}>
        <Image
          source={{ uri: restaurant.bannerUrl }}
          style={{ width, height: HEADER_HEIGHT }}
          contentFit="cover"
        />
        <LinearGradient
          colors={['rgba(9,9,14,0.20)', 'transparent', 'rgba(9,9,14,0.90)', COLORS.bg]}
          locations={[0, 0.25, 0.75, 1]}
          style={{ position: 'absolute', inset: 0 }}
        />
      </Animated.View>

      {/* Nav bar overlay */}
      <Animated.View style={[navStyle, {
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingHorizontal: 16, paddingTop: insets.top + 4, paddingBottom: 8,
      }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(9,9,14,0.65)',
            alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Text style={{ fontSize: 18, color: '#fff' }}>←</Text>
        </TouchableOpacity>
        <Text style={{
          fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff',
          opacity: scrollY.value > 100 ? 1 : 0,
        }}>
          {restaurant.name}
        </Text>
        <TouchableOpacity style={{
          width: 40, height: 40, borderRadius: 20,
          backgroundColor: 'rgba(9,9,14,0.65)',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <Text style={{ fontSize: 16, color: '#fff' }}>♡</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Main scrollable content */}
      <AnimatedScrollView
        style={{ flex: 1, marginTop: -(HEADER_HEIGHT) }}
        contentContainerStyle={{ paddingTop: HEADER_HEIGHT }}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        stickyHeaderIndices={[2]}
      >
        {/* Restaurant info */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
          <Text style={{
            fontSize: 26, fontFamily: 'Cormorant_700Bold',
            color: COLORS.textPrimary, letterSpacing: -0.7, marginBottom: 6,
          }}>
            {restaurant.name}
          </Text>
          <Text style={{
            fontSize: 13, color: COLORS.textSecondary,
            fontFamily: 'Outfit_400Regular', marginBottom: 10,
          }}>
            {restaurant.cuisine.join(' · ')}
          </Text>
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 10, flexWrap: 'wrap' }}>
            <RatingStars rating={restaurant.averageRating} reviewCount={restaurant.totalReviews} size={12} />
            <Badge label={`${restaurant.estimatedTime} min`} size="sm" />
            <Badge
              label={restaurant.deliveryFee === 0 ? 'Livraison gratuite' : `+${formatPrice(restaurant.deliveryFee)}`}
              variant={restaurant.deliveryFee === 0 ? 'success' : 'default'}
              size="sm"
            />
            {restaurant.isOpen
              ? <Badge label="Ouvert" variant="success" size="sm" dot />
              : <Badge label="Fermé" variant="danger" size="sm" dot />}
          </View>
          <Text style={{
            fontSize: 13, color: COLORS.textSecondary,
            fontFamily: 'Outfit_400Regular', lineHeight: 20,
          }}>
            {restaurant.description}
          </Text>
        </View>

        {/* Divider */}
        <View style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.06)', marginBottom: 0 }} />

        {/* Category tabs — sticky */}
        <View>
          <CategoryTabs
            categories={categoryNames}
            active={activeCategory}
            onSelect={setActiveCategory}
          />
        </View>

        {/* Menu items */}
        <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 120 }}>
          {items.map((item) => (
            <MenuItemRow key={item.id} item={item} onAdd={() => handleAdd(item)} />
          ))}
        </View>
      </AnimatedScrollView>

      {/* Floating cart button */}
      {cartCount > 0 && (
        <View style={{ position: 'absolute', bottom: insets.bottom + 16, left: 20, right: 20 }}>
          <TouchableOpacity
            onPress={() => router.push('/cart')}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={['#E8341C', '#FF7A35']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={{
                height: 58, borderRadius: RADIUS['2xl'],
                flexDirection: 'row', alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 20,
                shadowColor: COLORS.brandRed,
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.50,
                shadowRadius: 20,
                elevation: 12,
              }}
            >
              <Animated.View style={[cartBadgeStyle, {
                width: 28, height: 28, borderRadius: 14,
                backgroundColor: 'rgba(255,255,255,0.25)',
                alignItems: 'center', justifyContent: 'center',
              }]}>
                <Text style={{ fontSize: 13, fontFamily: 'Cormorant_700Bold', color: '#fff' }}>
                  {cartCount}
                </Text>
              </Animated.View>
              <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.3 }}>
                Voir le panier
              </Text>
              <Text style={{ fontSize: 16, color: 'rgba(255,255,255,0.75)' }}>→</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
