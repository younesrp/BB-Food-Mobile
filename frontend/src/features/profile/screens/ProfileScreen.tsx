import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { FadeInView } from '@/components/motion';
import { COLORS, RADIUS } from '@/theme';
import { Avatar, Badge } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import { formatDateTime } from '@/utils';

// Mock loyalty + favorites data
const LOYALTY_POINTS = 340;
const LOYALTY_NEXT = 500;
const MOCK_ADDRESSES = [
  { id: 'a1', label: '🏠 Domicile', street: '12 Rue de la Paix', city: 'Paris 75015', isDefault: true },
  { id: 'a2', label: '💼 Travail', street: '88 Avenue Kléber', city: 'Paris 75016', isDefault: false },
];
const MOCK_FAVORITES = [
  { id: 'f1', name: 'BB Burger Classic', restaurant: 'BB Food Paris 15', price: 9.90 },
  { id: 'f2', name: 'Tacos 2 Viandes', restaurant: 'BB Food Paris 11', price: 8.50 },
];

// ── Setting row ───────────────────────────────────────────────────────────────
function SettingRow({
  icon, label, value, onPress, toggle, toggleValue, onToggle, danger,
}: {
  icon: string; label: string; value?: string;
  onPress?: () => void; toggle?: boolean;
  toggleValue?: boolean; onToggle?: (v: boolean) => void;
  danger?: boolean;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress && !toggle}
      activeOpacity={onPress ? 0.75 : 1}
      style={{
        flexDirection: 'row', alignItems: 'center',
        paddingVertical: 14, gap: 14,
        borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)',
      }}
    >
      <View style={{
        width: 36, height: 36, borderRadius: 12,
        backgroundColor: danger ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.08)',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <Text style={{ fontSize: 16 }}>{icon}</Text>
      </View>
      <Text style={{
        flex: 1, fontSize: 15, fontFamily: 'Outfit_500Medium',
        color: danger ? '#EF4444' : COLORS.textPrimary,
      }}>
        {label}
      </Text>
      {toggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: 'rgba(255,255,255,0.12)', true: COLORS.brandRed }}
          thumbColor="#fff"
        />
      ) : value ? (
        <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>{value}</Text>
      ) : onPress ? (
        <Text style={{ fontSize: 16, color: COLORS.textTertiary }}>›</Text>
      ) : null}
    </TouchableOpacity>
  );
}

// ── Main Screen ───────────────────────────────────────────────────────────────
export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthStore();
  const [notifOrders, setNotifOrders] = useState(true);
  const [notifPromos, setNotifPromos] = useState(true);

  const loyaltyPct = Math.round((LOYALTY_POINTS / LOYALTY_NEXT) * 100);

  const handleLogout = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <View style={{ height: insets.top }} />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}>

        {/* Profile header */}
        <FadeInView index={0} style={{ paddingHorizontal: 20, paddingVertical: 20, marginBottom: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 20 }}>
            <Avatar name={user?.fullName} uri={user?.avatarUrl} size={68} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -0.5 }}>
                {user?.fullName ?? 'Invité'}
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', marginTop: 2 }}>
                {user?.email ?? 'Mode invité'}
              </Text>
              <Badge label="Client fidèle" variant="brand" size="sm" style={{ marginTop: 6 }} />
            </View>
            <TouchableOpacity style={{
              width: 36, height: 36, borderRadius: 18,
              backgroundColor: 'rgba(255,255,255,0.08)',
              alignItems: 'center', justifyContent: 'center',
            }}>
              <Text style={{ fontSize: 14, color: COLORS.textPrimary }}>✎</Text>
            </TouchableOpacity>
          </View>

          {/* Loyalty card */}
          <LinearGradient
            colors={['rgba(232,52,28,0.18)', 'rgba(255,122,53,0.10)']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            style={{
              borderRadius: RADIUS['2xl'], padding: 18,
              borderWidth: 1, borderColor: 'rgba(232,52,28,0.25)',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
              <View>
                <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_600SemiBold', letterSpacing: 0.6, textTransform: 'uppercase', marginBottom: 4 }}>
                  Points fidélité
                </Text>
                <Text style={{ fontSize: 32, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, letterSpacing: -1 }}>
                  {LOYALTY_POINTS}
                  <Text style={{ fontSize: 14, color: COLORS.textSecondary }}> pts</Text>
                </Text>
              </View>
              <View style={{
                backgroundColor: 'rgba(232,52,28,0.20)', borderRadius: 12,
                paddingHorizontal: 12, paddingVertical: 6,
              }}>
                <Text style={{ fontSize: 14, color: COLORS.brandRed }}>🏆</Text>
              </View>
            </View>
            {/* Progress bar */}
            <View style={{ marginBottom: 8 }}>
              <View style={{ height: 6, backgroundColor: 'rgba(255,255,255,0.10)', borderRadius: 3, overflow: 'hidden' }}>
                <View style={{
                  height: '100%', width: `${loyaltyPct}%`,
                  backgroundColor: COLORS.brandRed, borderRadius: 3,
                }} />
              </View>
            </View>
            <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
              {LOYALTY_NEXT - LOYALTY_POINTS} points pour votre prochaine récompense
            </Text>
          </LinearGradient>
        </FadeInView>

        {/* Addresses */}
        <FadeInView index={1} style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>Mes adresses</Text>
            <TouchableOpacity>
              <Text style={{ fontSize: 13, color: COLORS.brandRed, fontFamily: 'Outfit_600SemiBold' }}>+ Ajouter</Text>
            </TouchableOpacity>
          </View>
          <View style={{ gap: 10 }}>
            {MOCK_ADDRESSES.map((addr) => (
              <View key={addr.id} style={{
                backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'],
                padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12,
                borderWidth: 1, borderColor: addr.isDefault ? 'rgba(232,52,28,0.30)' : 'rgba(255,255,255,0.05)',
              }}>
                <View style={{
                  width: 40, height: 40, borderRadius: 20,
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  alignItems: 'center', justifyContent: 'center',
                }}>
                  <Text style={{ fontSize: 18 }}>{addr.label.split(' ')[0]}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
                    {addr.label.split(' ').slice(1).join(' ')}
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>
                    {addr.street}, {addr.city}
                  </Text>
                </View>
                {addr.isDefault && <Badge label="Par défaut" variant="brand" size="sm" />}
              </View>
            ))}
          </View>
        </FadeInView>

        {/* Favorites */}
        <FadeInView index={2} style={{ paddingHorizontal: 20, marginBottom: 24 }}>
          <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 12 }}>
            Mes favoris
          </Text>
          <View style={{ gap: 10 }}>
            {MOCK_FAVORITES.map((fav) => (
              <View key={fav.id} style={{
                backgroundColor: COLORS.bgCard, borderRadius: RADIUS['2xl'],
                padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12,
                borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
              }}>
                <Text style={{ fontSize: 22 }}>♡</Text>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>{fav.name}</Text>
                  <Text style={{ fontSize: 12, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular' }}>{fav.restaurant}</Text>
                </View>
                <Text style={{ fontSize: 14, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary }}>
                  {fav.price.toFixed(2)} €
                </Text>
              </View>
            ))}
          </View>
        </FadeInView>

        {/* Notifications */}
        <FadeInView index={3} style={{
          marginHorizontal: 20, backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS['2xl'], padding: 16,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginBottom: 24,
        }}>
          <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 8 }}>
            Notifications
          </Text>
          <SettingRow
            icon="📦" label="Mises à jour commandes"
            toggle toggleValue={notifOrders} onToggle={setNotifOrders}
          />
          <SettingRow
            icon="🏷" label="Promotions et offres"
            toggle toggleValue={notifPromos} onToggle={setNotifPromos}
          />
        </FadeInView>

        {/* Settings */}
        <FadeInView index={4} style={{
          marginHorizontal: 20, backgroundColor: COLORS.bgCard,
          borderRadius: RADIUS['2xl'], padding: 16,
          borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginBottom: 24,
        }}>
          <Text style={{ fontSize: 16, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, marginBottom: 8 }}>
            Compte
          </Text>
          <SettingRow icon="👤" label="Informations personnelles" value="" onPress={() => {}} />
          <SettingRow icon="🔒" label="Mot de passe" value="" onPress={() => {}} />
          <SettingRow icon="💳" label="Moyens de paiement" value="" onPress={() => {}} />
          <SettingRow icon="🌐" label="Langue" value="Français" />
          <SettingRow icon="📄" label="Mentions légales" onPress={() => {}} />
        </FadeInView>

        {/* Logout */}
        <FadeInView index={5} style={{ marginHorizontal: 20 }}>
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.85}
            style={{
              height: 50, borderRadius: RADIUS['2xl'],
              backgroundColor: 'rgba(239,68,68,0.10)',
              borderWidth: 1, borderColor: 'rgba(239,68,68,0.25)',
              alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#EF4444' }}>
              Se déconnecter
            </Text>
          </TouchableOpacity>
        </FadeInView>
      </ScrollView>
    </View>
  );
}
