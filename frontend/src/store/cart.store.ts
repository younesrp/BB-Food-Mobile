import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage';
import type { CartItem, CartItemSupplement } from '@/features/cart/types';
import type { MenuItemSummary } from '@/features/restaurant/types';
import { v4 as uuid } from 'uuid';

interface CartStore {
  restaurantId: string | null;
  restaurantName: string | null;
  items: CartItem[];

  // Computed
  totalItems: () => number;
  subtotal: () => number;

  // Actions
  addItem: (
    menuItem: MenuItemSummary,
    restaurantId: string,
    restaurantName: string,
    supplements?: CartItemSupplement[],
    notes?: string,
  ) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      restaurantId: null,
      restaurantName: null,
      items: [],

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      subtotal: () => get().items.reduce((sum, i) => sum + i.totalPrice, 0),

      addItem: (menuItem, restaurantId, restaurantName, supplements = [], notes) => {
        const { restaurantId: currentRestaurantId, items } = get();

        // If adding from a different restaurant, clear cart first
        if (currentRestaurantId && currentRestaurantId !== restaurantId) {
          set({ items: [], restaurantId: null, restaurantName: null });
        }

        const supplementsPrice = supplements.reduce(
          (sum, s) => sum + s.option.price,
          0,
        );
        const unitPrice = menuItem.price + supplementsPrice;

        // Check if exact same item + supplements already exists
        const existing = items.find(
          (i) =>
            i.menuItem.id === menuItem.id &&
            JSON.stringify(i.supplements) === JSON.stringify(supplements),
        );

        if (existing) {
          set({
            items: items.map((i) =>
              i.id === existing.id
                ? { ...i, quantity: i.quantity + 1, totalPrice: unitPrice * (i.quantity + 1) }
                : i,
            ),
          });
        } else {
          const newItem: CartItem = {
            id: uuid(),
            menuItem,
            restaurantId,
            quantity: 1,
            supplements,
            unitPrice,
            totalPrice: unitPrice,
            notes,
          };
          set({
            restaurantId,
            restaurantName,
            items: [...items, newItem],
          });
        }
      },

      removeItem: (cartItemId) => {
        const items = get().items.filter((i) => i.id !== cartItemId);
        set({
          items,
          restaurantId: items.length === 0 ? null : get().restaurantId,
          restaurantName: items.length === 0 ? null : get().restaurantName,
        });
      },

      updateQuantity: (cartItemId, quantity) => {
        if (quantity < 1) {
          get().removeItem(cartItemId);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.id === cartItemId
              ? { ...i, quantity, totalPrice: i.unitPrice * quantity }
              : i,
          ),
        });
      },

      clearCart: () => set({ items: [], restaurantId: null, restaurantName: null }),
    }),
    {
      name: STORAGE_KEYS.CART,
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
