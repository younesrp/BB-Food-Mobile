import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS } from '@/theme';
import { Badge, RatingStars, Input } from '@/components/ui';
import { MOCK_RESTAURANTS } from '@/lib/mock-data';
import { formatPrice } from '@/utils';

const { width } = Dimensions.get('window');

function RestaurantCard({ restaurant }: { restaurant: typeof MOCK_RESTAURANTS[0] }) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={anim}>
      <TouchableOpacity
        activeOpacity={1}
        onPressIn={() => { scale.value = withSpring(0.97, { stiffness: 400 }); }}
        onPressOut={() => { scale.value = withSpring(1); }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          router.push(`/restaurant/${restaurant.id}`);
        }}
        style={{
          backgroundColor: COLORS.bgCard, borderRadius: RADIUS['3xl'],
          overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
          marginBottom: 16,
        }}
      >
        {/* Banner */}
        <View style={{ height: 170, position: 'relative' }}>
          <Image
            source={{ uri: restaurant.bannerUrl }}
            style={{ width: '100%', height: '100%' }}
            contentFit="cover"
          />
          <LinearGradient
            colors={['transparent', 'rgba(9,9,14,0.75)']}
            style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 }}
          />
          {!restaurant.isOpen && (
            <View style={{
              position: 'absolute', inset: 0,
              backgroundColor: 'rgba(9,9,14,0.60)',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Badge label="Fermé" variant="danger" size="md" />
            </View>
          )}
          <View style={{
            position: 'absolute', top: 12, right: 12,
            backgroundColor: 'rgba(9,9,14,0.70)', borderRadius: 10,
            paddingHorizontal: 10, paddingVertical: 5,
          }}>
            <Text style={{ fontSize: 12, color: '#fff', fontFamily: 'Outfit_600SemiBold' }}>
              {restaurant.estimatedTime} min
            </Text>
          </View>
        </View>

        {/* Details */}
        <View style={{ padding: 16 }}>
          <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.3, marginBottom: 4 }}>
            {restaurant.name}
          </Text>
          <Text style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 10, fontFamily: 'Outfit_400Regular' }}>
            {restaurant.cuisine.join(' · ')}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <RatingStars rating={restaurant.averageRating} size={12} reviewCount={restaurant.totalReviews} />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Badge
                label={restaurant.deliveryFee === 0 ? 'Gratuit' : `+${formatPrice(restaurant.deliveryFee)}`}
                variant={restaurant.deliveryFee === 0 ? 'success' : 'default'} size="sm"
              />
              <Badge label={`${restaurant.distanceKm} km`} size="sm" />
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const FILTER_TABS = ['Tous', 'Ouvert', 'Halal', 'Livraison gratuite', 'Moins de 30 min'];

export default function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');

  const filtered = MOCK_RESTAURANTS.filter((r) => {
    const q = search.toLowerCase();
    if (q && !r.name.toLowerCase().includes(q) && !r.cuisine.some((c) => c.toLowerCase().includes(q))) return false;
    if (activeFilter === 'Ouvert' && !r.isOpen) return false;
    if (activeFilter === 'Livraison gratuite' && r.deliveryFee > 0) return false;
    if (activeFilter === 'Moins de 30 min' && r.estimatedTime >= 30) return false;
    return true;
  });

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ height: insets.top }} />

      {/* Header */}
      <FadeInView index={0} style={{ paddingHorizontal: 20, paddingBottom: 16 }}>
        <Text style={{
          fontSize: 28, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary,
          letterSpacing: -0.8, marginBottom: 16,
        }}>
          Explorer
        </Text>
        <Input
          placeholder="Restaurant, cuisine, plat…"
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          leftIcon={<Text style={{ fontSize: 16, color: COLORS.textTertiary }}>🔍</Text>}
        />
      </FadeInView>

      {/* Filters */}
      <FadeInView index={1}>
      <ScrollView
        horizontal showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 8, paddingBottom: 16 }}
      >
        {FILTER_TABS.map((f) => (
          <TouchableOpacity
            key={f}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setActiveFilter(f); }}
            style={{
              paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
              backgroundColor: activeFilter === f ? COLORS.brandRed : 'rgba(255,255,255,0.07)',
              borderWidth: 1, borderColor: activeFilter === f ? COLORS.brandRed : 'rgba(255,255,255,0.09)',
            }}
          >
            <Text style={{
              fontSize: 13, fontFamily: 'Outfit_600SemiBold',
              color: activeFilter === f ? '#fff' : COLORS.textSecondary,
            }}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      </FadeInView>

      {/* Results */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: insets.bottom + 100 }}
      >
        <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', marginBottom: 16 }}>
          {filtered.length} restaurant{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
        </Text>
        {filtered.map((r, i) => (
          <FadeInView key={r.id} index={i} delay={80}>
            <RestaurantCard restaurant={r} />
          </FadeInView>
        ))}
        {filtered.length === 0 && (
          <View style={{ alignItems: 'center', paddingVertical: 60 }}>
            <Text style={{ fontSize: 40, marginBottom: 12 }}>🍽</Text>
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 6 }}>
              Aucun résultat
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', textAlign: 'center' }}>
              Essayez un autre terme ou supprimez les filtres.
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
