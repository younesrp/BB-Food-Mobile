import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { COLORS } from '@/theme';

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 32 }}>
      <Text style={{ fontSize: 48, marginBottom: 16 }}>🔍</Text>
      <Text style={{ fontSize: 22, fontFamily: 'Cormorant_700Bold', color: COLORS.textPrimary, textAlign: 'center', marginBottom: 8 }}>
        Page introuvable
      </Text>
      <Text style={{ fontSize: 14, color: COLORS.textSecondary, fontFamily: 'Outfit_400Regular', textAlign: 'center', marginBottom: 32 }}>
        Cette page n'existe pas ou a été déplacée.
      </Text>
      <TouchableOpacity
        onPress={() => router.replace('/(tabs)')}
        style={{
          backgroundColor: COLORS.brandRed, borderRadius: 16,
          paddingHorizontal: 24, paddingVertical: 12,
        }}
      >
        <Text style={{ fontSize: 15, fontFamily: 'Outfit_700Bold', color: '#fff' }}>
          Retour à l'accueil
        </Text>
      </TouchableOpacity>
    </View>
  );
}
