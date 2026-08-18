import AsyncStorage from '@react-native-async-storage/async-storage';

/** Zustand persist adapter — works in Expo Go. */
export const zustandStorage = AsyncStorage;

export const STORAGE_KEYS = {
  AUTH_USER: 'auth:user',
  CART: 'cart:items',
  ONBOARDING_DONE: 'app:onboarding-done',
  DRIVER: 'driver:state',
} as const;
