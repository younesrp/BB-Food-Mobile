export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REFUNDED';

export type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';

export interface OrderItemSummary {
  id: string;
  menuItemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  supplements?: Record<string, unknown> | null;
  notes?: string | null;
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  restaurantId: string;
  restaurantName?: string;
  restaurantLogoUrl?: string | null;
  status: OrderStatus;
  type: OrderType;
  total: number;
  createdAt: string;
  estimatedTime?: number | null;
  items: OrderItemSummary[];
}

export interface OrderDetail extends OrderSummary {
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  tableNumber?: string | null;
  deliveryAddress?: Record<string, unknown> | null;
  notes?: string | null;
  confirmedAt?: string | null;
  preparedAt?: string | null;
  deliveredAt?: string | null;
  statusHistory: { status: OrderStatus; note?: string | null; createdAt: string }[];
}
