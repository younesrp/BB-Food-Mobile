import { useRef, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
  FlatList, Pressable, TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring,
  useAnimatedScrollHandler, interpolate, Extrapolation,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS, SHADOW, GRADIENTS } from '@/theme';
import { Avatar, Badge, RatingStars } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import {
  MOCK_RESTAURANTS, MOCK_CATEGORIES, MOCK_PROMOTIONS, MOCK_MENU_ITEMS,
} from '@/lib/mock-data';
import { formatPrice } from '@/utils';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.72;
const PROMO_WIDTH = width * 0.82;

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

// ── Search Bar ────────────────────────────────────────────────────────────────
function SearchBar({ onFocus }: { onFocus: () => void }) {
  return (
    <TouchableOpacity
      onPress={onFocus}
      activeOpacity={0.85}
      style={{
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: 'rgba(250,247,242,0.06)',
        borderRadius: RADIUS['2xl'], height: 50,
        paddingHorizontal: 16, marginHorizontal: 20,
        borderWidth: 1, borderColor: COLORS.borderDefault,
      }}
    >
      <Text style={{ fontSize: 16, color: COLORS.textTertiary }}>🔍</Text>
      <Text style={{
        fontSize: 15, fontFamily: 'Outfit_400Regular',
        color: COLORS.textTertiary, flex: 1,
      }}>
        Rechercher un plat, restaurant…
      </Text>
      <View style={{
        backgroundColor: COLORS.brandRed, borderRadius: 10,
        paddingHorizontal: 10, paddingVertical: 4,
      }}>
        <Text style={{ fontSize: 11, color: '#fff', fontFamily: 'Outfit_600SemiBold' }}>
          Filtrer
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ── Category Chip ─────────────────────────────────────────────────────────────
function CategoryChip({
  emoji, name, active, onPress,
}: {
  emoji: string; name: string; active: boolean; onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={anim}>
      <TouchableOpacity
        onPress={() => {
          scale.value = withSpring(0.92, { stiffness: 500 }, () => { scale.value = withSpring(1); });
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        activeOpacity={1}
        style={{
          alignItems: 'center', gap: 6, paddingHorizontal: 16,
          paddingVertical: 10, borderRadius: RADIUS.xl,
          backgroundColor: active ? COLORS.brandRed : COLORS.bgElevated,
          borderWidth: 1,
          borderColor: active ? COLORS.brandRed : COLORS.borderDefault,
          minWidth: 72,
        }}
      >
        <Text style={{ fontSize: 22 }}>{emoji}</Text>
        <Text style={{
          fontSize: 11, fontFamily: 'Outfit_600SemiBold',
          color: active ? '#fff' : COLORS.textSecondary,
        }}>
          {name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── Promo Banner ──────────────────────────────────────────────────────────────
function PromoBanner({ promo }: { promo: typeof MOCK_PROMOTIONS[0] }) {
  return (
    <TouchableOpacity activeOpacity={0.90} style={{ width: PROMO_WIDTH }}>
      <LinearGradient
        colors={promo.gradient as [string, string]}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={{
          borderRadius: RADIUS['3xl'], padding: 20, height: 130,
          justifyContent: 'space-between',
        }}
      >
        <View>
          <Text style={{ fontSize: 18, fontFamily: 'Cormorant_700Bold', color: '#fff', letterSpacing: -0.5 }}>
            {promo.title}
          </Text>
          <Text style={{ fontSize: 13, fontFamily: 'Outfit_400Regular', color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>
            {promo.subtitle}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{
            backgroundColor: 'rgba(255,255,255,0.20)',
            borderRadius: 10, paddingHorizontal: 12, paddingVertical: 5,
          }}>
            <Text style={{ fontSize: 12, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: 1 }}>
              {promo.code}
            </Text>
          </View>
          <Text style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontFamily: 'Outfit_400Regular' }}>
            Voir l'offre →
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

// ── Restaurant Card ───────────────────────────────────────────────────────────
function RestaurantCard({ restaurant }: { restaurant: typeof MOCK_RESTAURANTS[0] }) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={[anim, { width: CARD_WIDTH, marginRight: 16 }]}>
      <TouchableOpacity
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push(`/restaurant/${restaurant.id}`);
        }}
        onPressIn={() => { scale.value = withSpring(0.97, { stiffness: 500 }); }}
        onPressOut={() => { scale.value = withSpring(1, { stiffness: 400 }); }}
        activeOpacity={1}
      >
        {/* Banner image */}
        <View style={{
          height: 155, borderRadius: RADIUS['2xl'], overflow: 'hidden',
          backgroundColor: COLORS.bgElevated, marginBottom: 12,
          position: 'relative',
        }}>
          <Image
            source={{ uri: restaurant.bannerUrl }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
            transition={300}
          />
          <LinearGradient
            colors={['transparent', 'rgba(9,9,14,0.65)']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 }}
          />
          {/* Status badge */}
          {!restaurant.isOpen && (
            <View style={{
              position: 'absolute', inset: 0,
              backgroundColor: 'rgba(9,9,14,0.65)',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Badge label="Fermé" variant="danger" size="md" />
            </View>
          )}
          {/* Delivery fee */}
          <View style={{
            position: 'absolute', top: 10, right: 10,
            backgroundColor: 'rgba(9,9,14,0.75)',
            borderRadius: 10, paddingHorizontal: 8, paddingVertical: 4,
            backdropFilter: 'blur(10px)',
          }}>
            <Text style={{ fontSize: 11, color: '#fff', fontFamily: 'Outfit_600SemiBold' }}>
              {restaurant.deliveryFee === 0 ? 'Livraison gratuite' : `+${formatPrice(restaurant.deliveryFee)}`}
            </Text>
          </View>
        </View>

        {/* Info */}
        <View style={{ paddingHorizontal: 2 }}>
          <Text style={{
            fontSize: 16, fontFamily: 'Outfit_700Bold',
            color: COLORS.textPrimary, marginBottom: 4, letterSpacing: -0.3,
          }}>
            {restaurant.name}
          </Text>
          <Text style={{
            fontSize: 12, color: COLORS.textSecondary,
            fontFamily: 'Outfit_400Regular', marginBottom: 8,
          }}>
            {restaurant.cuisine.join(' · ')}
          </Text>
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <RatingStars rating={restaurant.averageRating} size={11} reviewCount={restaurant.totalReviews} />
            <Text style={{ fontSize: 11, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
              {restaurant.estimatedTime} min
            </Text>
            <Text style={{ fontSize: 11, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
              {restaurant.distanceKm} km
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── Popular Item Card ─────────────────────────────────────────────────────────
function PopularCard({ item }: { item: typeof MOCK_MENU_ITEMS[0] }) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={[anim, { width: 148, marginRight: 12 }]}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={() => { scale.value = withSpring(0.96, { stiffness: 500 }); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push(`/restaurant/${item.restaurantId}/item/${item.id}`);
        }}
      >
        <View style={{
          height: 140, borderRadius: RADIUS['2xl'], overflow: 'hidden',
          backgroundColor: COLORS.bgElevated, marginBottom: 10,
        }}>
          <Image source={{ uri: item.imageUrl }} style={{ width: '100%', height: '100%' }} contentFit="cover" />
          <LinearGradient
            colors={['transparent', 'rgba(9,9,14,0.70)']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 60 }}
          />
          <View style={{ position: 'absolute', bottom: 8, left: 10 }}>
            <Text style={{ fontSize: 14, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
              {formatPrice(item.price)}
            </Text>
          </View>
          {item.isPopular && (
            <View style={{
              position: 'absolute', top: 8, right: 8,
              backgroundColor: COLORS.brandRed, borderRadius: 8,
              paddingHorizontal: 6, paddingVertical: 3,
            }}>
              <Text style={{ fontSize: 9, color: '#fff', fontFamily: 'Outfit_700Bold' }}>🔥 POP</Text>
            </View>
          )}
        </View>
        <Text style={{
          fontSize: 13, fontFamily: 'Outfit_600SemiBold',
          color: COLORS.textPrimary, lineHeight: 18,
        }} numberOfLines={2}>
          {item.name}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── Section Header ────────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, onMore }: { title: string; subtitle?: string; onMore?: () => void }) {
  return (
    <View style={{
      flexDirection: 'row', alignItems: 'flex-end',
      justifyContent: 'space-between', marginBottom: 16,
    }}>
      <View>
        <Text style={{
          fontSize: 22, fontFamily: 'Cormorant_700Bold',
          color: COLORS.textPrimary, letterSpacing: -0.6,
        }}>
          {title}
        </Text>
        {subtitle && (
          <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', marginTop: 2 }}>
            {subtitle}
          </Text>
        )}
      </View>
      {onMore && (
        <TouchableOpacity onPress={onMore}>
          <Text style={{ fontSize: 13, color: COLORS.brandRed, fontFamily: 'Outfit_600SemiBold' }}>
            Voir tout
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  const [activeCategory, setActiveCategory] = useState('');
  const scrollY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler((e) => {
    scrollY.value = e.contentOffset.y;
  });

  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 60], [1, 0.96], Extrapolation.CLAMP),
  }));

  const popularItems = MOCK_MENU_ITEMS.filter((m) => m.isPopular);

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Status bar area */}
      <View style={{ height: insets.top, backgroundColor: COLORS.bg }} />

      {/* Sticky Header */}
      <Animated.View style={[{
        paddingHorizontal: 20, paddingVertical: 14,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
      }, headerStyle]}>
        <View>
          <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
            Bonjour 👋
          </Text>
          <Text style={{
            fontSize: 20, fontFamily: 'Cormorant_700Bold',
            color: COLORS.textPrimary, letterSpacing: -0.5,
          }}>
            {user?.fullName?.split(' ')[0] ?? 'Invité'}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
          {/* Notifications */}
          <TouchableOpacity style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(255,255,255,0.08)',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 16 }}>🔔</Text>
          </TouchableOpacity>
          {/* Avatar */}
          <TouchableOpacity onPress={() => router.push('/(tabs)/profile')}>
            <Avatar name={user?.fullName} uri={user?.avatarUrl} size={40} />
          </TouchableOpacity>
        </View>
      </Animated.View>

      {/* Scrollable content */}
      <AnimatedScrollView
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      >
        {/* Search */}
        <FadeInView index={0} style={{ marginBottom: 24 }}>
          <SearchBar onFocus={() => {}} />
        </FadeInView>

        {/* Active order banner */}
        <FadeInView index={1} style={{ marginHorizontal: 20, marginBottom: 24 }}>
        <TouchableOpacity
          onPress={() => router.push('/order/o1/tracking')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={[...GRADIENTS.emberSoft]}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={{
              borderRadius: RADIUS['2xl'], padding: 16,
              borderWidth: 1, borderColor: COLORS.brandRed + '44',
              flexDirection: 'row', alignItems: 'center', gap: 12,
            }}
          >
            <View style={{
              width: 36, height: 36, borderRadius: 18,
              backgroundColor: COLORS.brandRed,
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 16 }}>🍔</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                Commande en cours
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                BB-2026-04521 · En préparation · ~15 min
              </Text>
            </View>
            <Text style={{ color: COLORS.brandRed, fontSize: 14 }}>→</Text>
          </LinearGradient>
        </TouchableOpacity>
        </FadeInView>

        {/* Categories */}
        <FadeInView index={2} style={{ marginBottom: 28 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 14 }}>
            <Text style={{
              fontSize: 22, fontFamily: 'Cormorant_700Bold',
              color: COLORS.textPrimary, letterSpacing: -0.6,
            }}>
              Catégories
            </Text>
          </View>
          <ScrollView
            horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          >
            {MOCK_CATEGORIES.map((cat) => (
              <CategoryChip
                key={cat.id}
                emoji={cat.emoji}
                name={cat.name}
                active={activeCategory === cat.id}
                onPress={() => setActiveCategory(activeCategory === cat.id ? '' : cat.id)}
              />
            ))}
          </ScrollView>
        </FadeInView>

        {/* Promotions */}
        <FadeInView index={3} style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 14 }}>
            <SectionHeader title="Offres du moment" subtitle="Profitez-en avant qu'elles expirent" />
          </View>
          <ScrollView
            horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
            snapToInterval={PROMO_WIDTH + 14}
            decelerationRate="fast"
          >
            {MOCK_PROMOTIONS.map((promo) => (
              <PromoBanner key={promo.id} promo={promo} />
            ))}
          </ScrollView>
        </FadeInView>

        {/* Popular restaurants */}
        <FadeInView index={4} style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 4 }}>
            <SectionHeader
              title="Près de vous"
              subtitle="Les meilleurs restaurants du moment"
              onMore={() => router.push('/(tabs)/explore')}
            />
          </View>
          <ScrollView
            horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 0 }}
            snapToInterval={CARD_WIDTH + 16}
            decelerationRate="fast"
          >
            {MOCK_RESTAURANTS.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </ScrollView>
        </FadeInView>

        {/* Popular items */}
        <FadeInView index={5} style={{ marginBottom: 32 }}>
          <View style={{ paddingHorizontal: 20 }}>
            <SectionHeader title="Incontournables" subtitle="Les plats préférés de nos clients" />
          </View>
          <ScrollView
            horizontal showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            {popularItems.map((item) => (
              <PopularCard key={item.id} item={item} />
            ))}
          </ScrollView>
        </FadeInView>

        {/* Recommendation section */}
        <FadeInView index={6} style={{ paddingHorizontal: 20, marginBottom: 40 }}>
          <SectionHeader title="Recommandés pour vous" />
          <View style={{ gap: 14 }}>
            {MOCK_RESTAURANTS.slice(0, 2).map((r) => (
              <TouchableOpacity
                key={r.id}
                onPress={() => router.push(`/restaurant/${r.id}`)}
                activeOpacity={0.88}
                style={{
                  flexDirection: 'row', gap: 14,
                  backgroundColor: COLORS.bgCard,
                  borderRadius: RADIUS['2xl'], padding: 12,
                  borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
                }}
              >
                <Image
                  source={{ uri: r.bannerUrl }}
                  style={{ width: 90, height: 90, borderRadius: RADIUS.xl }}
                  contentFit="cover"
                />
                <View style={{ flex: 1, justifyContent: 'center', gap: 5 }}>
                  <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.3 }}>
                    {r.name}
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                    {r.cuisine.join(' · ')}
                  </Text>
                  <RatingStars rating={r.averageRating} size={11} reviewCount={r.totalReviews} />
                  <View style={{ flexDirection: 'row', gap: 8, marginTop: 2 }}>
                    <Badge label={`${r.estimatedTime} min`} size="sm" />
                    {r.deliveryFee === 0 && <Badge label="Livraison gratuite" variant="success" size="sm" />}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </FadeInView>
      </AnimatedScrollView>
    </View>
  );
}
