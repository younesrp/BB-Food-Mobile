import { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue, useAnimatedStyle, withSpring, withSequence, withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { COLORS, RADIUS } from '@/theme';
import { Badge, RatingStars, QuantityStepper } from '@/components/ui';
import { useCartStore } from '@/store/cart.store';
import { MOCK_MENU_ITEMS, MOCK_RESTAURANTS } from '@/lib/mock-data';
import { formatPrice } from '@/utils';
import type { MockSupplementGroup } from '@/lib/mock-data';

const { width, height } = Dimensions.get('window');

// ── Supplement Option ─────────────────────────────────────────────────────────
function SupplementOption({
  option, selected, multiple, onToggle,
}: {
  option: { id: string; name: string; price: number };
  selected: boolean;
  multiple: boolean;
  onToggle: () => void;
}) {
  const scale = useSharedValue(1);
  const anim = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Animated.View style={anim}>
      <TouchableOpacity
        onPress={() => {
          scale.value = withSpring(0.95, { stiffness: 500 }, () => { scale.value = withSpring(1); });
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onToggle();
        }}
        activeOpacity={1}
        style={{
          flexDirection: 'row', alignItems: 'center',
          justifyContent: 'space-between', paddingVertical: 14,
          borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 }}>
          {/* Checkbox / Radio */}
          <View style={{
            width: 22, height: 22,
            borderRadius: multiple ? 6 : 11,
            borderWidth: 2,
            borderColor: selected ? COLORS.brandRed : 'rgba(255,255,255,0.20)',
            backgroundColor: selected ? COLORS.brandRed : 'transparent',
            alignItems: 'center', justifyContent: 'center',
          }}>
            {selected && <Text style={{ color: '#fff', fontSize: 13, fontFamily: 'Outfit_700Bold' }}>✓</Text>}
          </View>
          <Text style={{
            fontSize: 15, fontFamily: selected ? 'Outfit_600SemiBold' : 'Outfit_400Regular',
            color: selected ? COLORS.textPrimary : COLORS.textSecondary,
          }}>
            {option.name}
          </Text>
        </View>
        {option.price > 0 && (
          <Text style={{
            fontSize: 13, fontFamily: 'Outfit_600SemiBold',
            color: selected ? COLORS.brandRed : COLORS.textSecondary,
          }}>
            +{formatPrice(option.price)}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function MenuItemScreen() {
  const { id, itemId } = useLocalSearchParams<{ id: string; itemId: string }>();
  const insets = useSafeAreaInsets();
  const item = MOCK_MENU_ITEMS.find((m) => m.id === itemId) ?? MOCK_MENU_ITEMS[0];
  const restaurant = MOCK_RESTAURANTS.find((r) => r.id === item.restaurantId) ?? MOCK_RESTAURANTS[0];
  const { addItem } = useCartStore();

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string[]>>({});

  const btnScale = useSharedValue(1);
  const btnAnim = useAnimatedStyle(() => ({ transform: [{ scale: btnScale.value }] }));

  // Calculate total price
  const supplementsTotal = Object.entries(selectedOptions).reduce((total, [groupId, optionIds]) => {
    const group = item.supplements?.find((g) => g.id === groupId);
    if (!group) return total;
    return total + optionIds.reduce((s, oid) => {
      const opt = group.options.find((o) => o.id === oid);
      return s + (opt?.price ?? 0);
    }, 0);
  }, 0);

  const unitPrice = item.price + supplementsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleOption = (group: MockSupplementGroup, optionId: string) => {
    setSelectedOptions((prev) => {
      const current = prev[group.id] ?? [];
      if (group.multiple) {
        return {
          ...prev,
          [group.id]: current.includes(optionId)
            ? current.filter((id) => id !== optionId)
            : [...current, optionId],
        };
      } else {
        return {
          ...prev,
          [group.id]: current[0] === optionId ? [] : [optionId],
        };
      }
    });
  };

  const allRequiredSelected = (item.supplements ?? [])
    .filter((g) => g.required)
    .every((g) => (selectedOptions[g.id]?.length ?? 0) > 0);

  const handleAddToCart = () => {
    if (!allRequiredSelected) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return;
    }

    btnScale.value = withSequence(
      withSpring(0.88, { stiffness: 600, damping: 12 }),
      withSpring(1.08, { stiffness: 300, damping: 12 }),
      withSpring(1, { stiffness: 250, damping: 15 }),
    );
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    // Build supplements for cart
    const supplements = Object.entries(selectedOptions).flatMap(([groupId, optIds]) => {
      const group = item.supplements?.find((g) => g.id === groupId);
      if (!group) return [];
      return optIds.map((optId) => {
        const opt = group.options.find((o) => o.id === optId)!;
        return { groupId, groupName: group.name, option: { id: opt.id, name: opt.name, price: opt.price } };
      });
    });

    addItem(
      { ...item },
      restaurant.id,
      restaurant.name,
      supplements,
    );

    setTimeout(() => router.back(), 400);
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      {/* Image Header */}
      <View style={{ height: 300, position: 'relative' }}>
        <Image
          source={{ uri: item.imageUrl }}
          style={{ width, height: 300 }}
          contentFit="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(9,9,14,0.85)', COLORS.bg]}
          locations={[0.4, 0.8, 1]}
          style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 200 }}
        />
        {/* Close button */}
        <View style={{ position: 'absolute', top: insets.top + 8, left: 16 }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40, height: 40, borderRadius: 20,
              backgroundColor: 'rgba(9,9,14,0.65)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 18, color: '#fff' }}>✕</Text>
          </TouchableOpacity>
        </View>
        {/* Favorite */}
        <View style={{ position: 'absolute', top: insets.top + 8, right: 16 }}>
          <TouchableOpacity style={{
            width: 40, height: 40, borderRadius: 20,
            backgroundColor: 'rgba(9,9,14,0.65)',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Text style={{ fontSize: 16, color: '#fff' }}>♡</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={{ flex: 1, marginTop: -60 }}
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Item header */}
        <View style={{ paddingHorizontal: 20, paddingBottom: 20 }}>
          <View style={{ flexDirection: 'row', gap: 8, marginBottom: 10 }}>
            {item.isPopular && <Badge label="🔥 Populaire" variant="brand" />}
            {item.isHalal && <Badge label="Halal" variant="success" />}
          </View>
          <Text style={{
            fontSize: 28, fontFamily: 'Cormorant_700Bold',
            color: COLORS.textPrimary, letterSpacing: -0.8, marginBottom: 10,
          }}>
            {item.name}
          </Text>
          <Text style={{
            fontSize: 14, color: COLORS.textSecondary,
            fontFamily: 'Outfit_400Regular', lineHeight: 22, marginBottom: 16,
          }}>
            {item.description}
          </Text>
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <Text style={{ fontSize: 24, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary }}>
              {formatPrice(item.price)}
            </Text>
            {item.calories && (
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                {item.calories} kcal
              </Text>
            )}
            {item.rating && <RatingStars rating={item.rating} size={12} />}
          </View>
        </View>

        {/* Supplements */}
        {(item.supplements ?? []).map((group) => {
          const selectedInGroup = selectedOptions[group.id] ?? [];
          return (
            <View key={group.id} style={{
              marginHorizontal: 20, marginBottom: 20,
              backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'],
              padding: 16,
              borderWidth: 1, borderColor: 'rgba(255,255,255,0.06)',
            }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                  {group.name}
                </Text>
                <Badge
                  label={group.required ? 'Requis' : 'Optionnel'}
                  variant={group.required ? 'brand' : 'default'}
                  size="sm"
                />
              </View>
              {group.multiple && (
                <Text style={{ fontSize: 11, color: COLORS.textTertiary, fontFamily: 'Outfit_400Regular', marginBottom: 8 }}>
                  Plusieurs choix possibles
                </Text>
              )}
              {group.options.map((opt) => (
                <SupplementOption
                  key={opt.id}
                  option={opt}
                  selected={selectedInGroup.includes(opt.id)}
                  multiple={group.multiple}
                  onToggle={() => toggleOption(group, opt.id)}
                />
              ))}
            </View>
          );
        })}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: insets.bottom + 16,
        paddingTop: 16, paddingHorizontal: 20,
        backgroundColor: COLORS.bg,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.06)',
      }}>
        {/* Quantity + total */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <QuantityStepper
            quantity={quantity}
            onDecrement={() => setQuantity(Math.max(1, quantity - 1))}
            onIncrement={() => setQuantity(quantity + 1)}
            min={1}
          />
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>Total</Text>
            <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
              {formatPrice(totalPrice)}
            </Text>
          </View>
        </View>

        {/* Add to cart */}
        <Animated.View style={btnAnim}>
          <TouchableOpacity
            onPress={handleAddToCart}
            disabled={!allRequiredSelected}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={allRequiredSelected ? ['#E8341C', '#FF7A35'] : ['#333', '#444']}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={{
                height: 58, borderRadius: RADIUS['2xl'],
                alignItems: 'center', justifyContent: 'center',
                shadowColor: allRequiredSelected ? COLORS.brandRed : 'transparent',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.45, shadowRadius: 16, elevation: 10,
              }}
            >
              <Text style={{ fontSize: 17, fontFamily: 'Outfit_700Bold', color: '#fff', letterSpacing: -0.2 }}>
                {allRequiredSelected
                  ? `Ajouter au panier · ${formatPrice(totalPrice)}`
                  : 'Sélectionnez vos options'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}
