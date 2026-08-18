import {
  View, Text, TouchableOpacity, ScrollView, Alert,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from '@/lib/haptics';
import { useDriverStore } from '@/store/driver.store';
import { COLORS, RADIUS } from '@/theme';

function ProfileRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={{
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: 'rgba(255,255,255,0.05)',
    }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <Text style={{ fontSize: 18 }}>{icon}</Text>
        <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary }}>
          {label}
        </Text>
      </View>
      <Text style={{ fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: COLORS.textPrimary }}>
        {value}
      </Text>
    </View>
  );
}

export default function DriverProfileScreen() {
  const insets = useSafeAreaInsets();
  const { driver, logout } = useDriverStore();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            logout();
            router.replace('/(driver-auth)/login');
          },
        },
      ],
    );
  };

  const vehicleLabel =
    driver?.vehicleType === 'BIKE' ? 'Vélo' :
    driver?.vehicleType === 'CAR' ? 'Voiture' : 'Scooter';

  const vehicleIcon =
    driver?.vehicleType === 'BIKE' ? '🚲' :
    driver?.vehicleType === 'CAR' ? '🚗' : '🛵';

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      >
        {/* Header */}
        <LinearGradient
          colors={['rgba(232,52,28,0.1)', 'transparent']}
          style={{
            paddingTop: insets.top + 16,
            paddingBottom: 28,
            paddingHorizontal: 20,
            alignItems: 'center',
          }}
        >
          {/* Avatar */}
          <LinearGradient
            colors={['#E8341C', '#FF7A35']}
            style={{
              width: 80, height: 80, borderRadius: 26,
              alignItems: 'center', justifyContent: 'center',
              marginBottom: 16,
              shadowColor: '#E8341C', shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.4, shadowRadius: 16, elevation: 10,
            }}
          >
            <Text style={{ fontSize: 36 }}>{vehicleIcon}</Text>
          </LinearGradient>

          <Text style={{ fontSize: 22, fontFamily: 'Outfit_700Bold', color: COLORS.textPrimary, letterSpacing: -0.4, marginBottom: 4 }}>
            {driver?.fullName ?? 'Livreur'}
          </Text>
          <Text style={{ fontSize: 14, fontFamily: 'Outfit_400Regular', color: COLORS.textSecondary, marginBottom: 16 }}>
            {driver?.email}
          </Text>

          {/* Rating + deliveries */}
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <View style={{
              backgroundColor: 'rgba(201,169,110,0.15)',
              paddingHorizontal: 16, paddingVertical: 8,
              borderRadius: RADIUS.pill,
              flexDirection: 'row', alignItems: 'center', gap: 6,
            }}>
              <Text style={{ fontSize: 16 }}>⭐</Text>
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#C9A96E' }}>
                {driver?.rating?.toFixed(1) ?? '4.8'}
              </Text>
            </View>
            <View style={{
              backgroundColor: 'rgba(34,197,94,0.12)',
              paddingHorizontal: 16, paddingVertical: 8,
              borderRadius: RADIUS.pill,
              flexDirection: 'row', alignItems: 'center', gap: 6,
            }}>
              <Text style={{ fontSize: 16 }}>📦</Text>
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: COLORS.brandGreen }}>
                {driver?.totalDeliveries ?? 0} livraisons
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* Info card */}
        <View style={{ paddingHorizontal: 20, gap: 16 }}>
          <View style={{
            backgroundColor: COLORS.bgCard,
            borderRadius: RADIUS['2xl'],
            paddingHorizontal: 16,
            borderWidth: 1,
            borderColor: 'rgba(255,255,255,0.07)',
          }}>
            <ProfileRow icon="📱" label="Téléphone" value={driver?.phone ?? '—'} />
            <ProfileRow icon={vehicleIcon} label="Véhicule" value={vehicleLabel} />
            <ProfileRow icon="🔖" label="Plaque" value={driver?.vehiclePlate ?? '—'} />
            <ProfileRow
              icon="✅"
              label="Statut"
              value={driver?.isVerified ? 'Vérifié' : 'En attente'}
            />
          </View>

          {/* Logout */}
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.85}
          >
            <View style={{
              backgroundColor: 'rgba(239,68,68,0.1)',
              borderRadius: RADIUS.xl,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              borderWidth: 1,
              borderColor: 'rgba(239,68,68,0.2)',
            }}>
              <Text style={{ fontSize: 18 }}>🚪</Text>
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_600SemiBold', color: '#EF4444' }}>
                Se déconnecter
              </Text>
            </View>
          </TouchableOpacity>

          {/* Switch to customer app */}
          <TouchableOpacity
            onPress={() => router.replace('/(auth)/login')}
            activeOpacity={0.85}
          >
            <View style={{
              backgroundColor: COLORS.bgCard,
              borderRadius: RADIUS.xl,
              padding: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              borderWidth: 1,
              borderColor: 'rgba(255,255,255,0.07)',
            }}>
              <Text style={{ fontSize: 18 }}>🍔</Text>
              <Text style={{ fontSize: 15, fontFamily: 'Outfit_600SemiBold', color: COLORS.textSecondary }}>
                Passer à l'app client
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
