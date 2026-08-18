import type { MenuItemSummary, SupplementOptionSummary } from '@/features/restaurant/types';

export interface CartItemsupplement {
  groupId: string;
  groupName: string;
  option: SupplementOptionSummary;
}

export interface CartItem {
  id: string; // unique cart entry id (uuid)
  menuItem: MenuItemSummary;
  restaurantId: string;
  quantity: number;
  supplements: CartItemSupplement[];
  unitPrice: number; // base + supplements
  totalPrice: number; // unitPrice * quantity
  notes?: string;
}

export interface CartState {
  restaurantId: string | null;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export type CartItemSupplement = CartItemsupplement;
