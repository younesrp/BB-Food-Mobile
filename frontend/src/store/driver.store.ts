import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage';
import type { DriverOrder, DriverProfile, GeoLocation } from '@/features/driver/types';

interface DriverState {
  // Profile
  driver: DriverProfile | null;
  setDriver: (driver: DriverProfile | null) => void;

  // Online status
  isOnline: boolean;
  setOnline: (online: boolean) => void;
  toggleOnline: () => void;

  // Current active order
  activeOrder: DriverOrder | null;
  setActiveOrder: (order: DriverOrder | null) => void;

  // GPS location
  currentLocation: GeoLocation | null;
  setCurrentLocation: (location: GeoLocation) => void;

  // Tracking interval reference (not persisted)
  isTracking: boolean;
  setIsTracking: (tracking: boolean) => void;

  // Today's earnings (lightweight cache)
  todayEarnings: number;
  setTodayEarnings: (amount: number) => void;
  addToTodayEarnings: (amount: number) => void;

  // Notification for new order
  incomingOrder: DriverOrder | null;
  setIncomingOrder: (order: DriverOrder | null) => void;

  logout: () => void;
}

export const useDriverStore = create<DriverState>()(
  persist(
    (set, get) => ({
      driver: null,
      setDriver: (driver) => set({ driver }),

      isOnline: false,
      setOnline: (isOnline) => set({ isOnline }),
      toggleOnline: () => set((s) => ({ isOnline: !s.isOnline })),

      activeOrder: null,
      setActiveOrder: (activeOrder) => set({ activeOrder }),

      currentLocation: null,
      setCurrentLocation: (currentLocation) => set({ currentLocation }),

      isTracking: false,
      setIsTracking: (isTracking) => set({ isTracking }),

      todayEarnings: 0,
      setTodayEarnings: (todayEarnings) => set({ todayEarnings }),
      addToTodayEarnings: (amount) => set((s) => ({ todayEarnings: s.todayEarnings + amount })),

      incomingOrder: null,
      setIncomingOrder: (incomingOrder) => set({ incomingOrder }),

      logout: () => set({
        driver: null,
        isOnline: false,
        activeOrder: null,
        currentLocation: null,
        isTracking: false,
        todayEarnings: 0,
        incomingOrder: null,
      }),
    }),
    {
      name: STORAGE_KEYS.DRIVER,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        driver: state.driver,
        isOnline: state.isOnline,
        activeOrder: state.activeOrder,
        todayEarnings: state.todayEarnings,
      }),
    },
  ),
);
