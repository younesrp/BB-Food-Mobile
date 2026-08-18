export type OrderStatus =
  | 'NEW'
  | 'ACCEPTED'
  | 'PREPARING'
  | 'COLLECTED'
  | 'ON_THE_WAY'
  | 'DELIVERED'
  | 'REJECTED';

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface DriverOrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface DriverOrder {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  createdAt: string;

  // Restaurant
  restaurantId: string;
  restaurantName: string;
  restaurantAddress: string;
  restaurantLocation: GeoLocation;

  // Customer
  customerId: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryLocation: GeoLocation;

  // Items
  items: DriverOrderItem[];

  // Financials
  subtotal: number;
  deliveryFee: number;
  total: number;
  driverEarning: number;

  // Distance / ETA
  distanceKm: number;
  estimatedMinutes: number;

  // Timestamps
  acceptedAt?: string;
  collectedAt?: string;
  deliveredAt?: string;
}

export interface DriverProfile {
  id: string;
  firebaseUid: string;
  email: string;
  fullName: string;
  phone: string;
  avatarUrl?: string | null;
  vehicleType: 'BIKE' | 'SCOOTER' | 'CAR';
  vehiclePlate: string;
  rating: number;
  totalDeliveries: number;
  isVerified: boolean;
}

export interface DriverEarnings {
  today: number;
  thisWeek: number;
  thisMonth: number;
  total: number;
  deliveriesToday: number;
  deliveriesThisWeek: number;
  averagePerDelivery: number;
}

export interface EarningEntry {
  id: string;
  orderId: string;
  orderNumber: string;
  amount: number;
  deliveredAt: string;
  restaurantName: string;
}

export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; color: string; bg: string; step: number }
> = {
  NEW: { label: 'Nouvelle commande', color: '#FF7A35', bg: 'rgba(255,122,53,0.15)', step: 0 },
  ACCEPTED: { label: 'Acceptée', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)', step: 1 },
  PREPARING: { label: 'En préparation', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', step: 2 },
  COLLECTED: { label: 'Collectée', color: '#8B5CF6', bg: 'rgba(139,92,246,0.15)', step: 3 },
  ON_THE_WAY: { label: 'En route', color: '#06B6D4', bg: 'rgba(6,182,212,0.15)', step: 4 },
  DELIVERED: { label: 'Livrée', color: '#22C55E', bg: 'rgba(34,197,94,0.15)', step: 5 },
  REJECTED: { label: 'Rejetée', color: '#EF4444', bg: 'rgba(239,68,68,0.15)', step: -1 },
};

export const STATUS_FLOW: OrderStatus[] = [
  'NEW',
  'ACCEPTED',
  'PREPARING',
  'COLLECTED',
  'ON_THE_WAY',
  'DELIVERED',
];

export const NEXT_STATUS_ACTION: Partial<Record<OrderStatus, { next: OrderStatus; label: string }>> = {
  ACCEPTED: { next: 'PREPARING', label: 'Confirmer la préparation' },
  PREPARING: { next: 'COLLECTED', label: 'J\'ai collecté la commande' },
  COLLECTED: { next: 'ON_THE_WAY', label: 'Je suis en route' },
  ON_THE_WAY: { next: 'DELIVERED', label: 'Confirmer la livraison' },
};
