// ─── Enums ─────────────────────────────────────────────────────────────────

export type OrderStatus =
  | 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY'
  | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';

export type OrderType = 'DINE_IN' | 'TAKEAWAY' | 'DELIVERY';
export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';
export type PaymentMethod = 'CARD' | 'CASH' | 'APPLE_PAY' | 'GOOGLE_PAY';
export type UserRole = 'CUSTOMER' | 'RESTAURANT_OWNER' | 'DELIVERY_DRIVER' | 'ADMIN';

// ─── Models ────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  firebaseUid: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
  _count?: { orders: number };
}

export interface Restaurant {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logoUrl?: string;
  bannerUrl?: string;
  cuisine: string[];
  averageRating: number;
  totalReviews: number;
  deliveryFee: number;
  minimumOrder: number;
  estimatedTime: number;
  isOpen: boolean;
  isVerified: boolean;
  address: string;
  city: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  email?: string;
}

export interface MenuCategory {
  id: string;
  restaurantId: string;
  name: string;
  slug: string;
  emoji?: string;
  imageUrl?: string;
  description?: string;
  sortOrder: number;
  isActive: boolean;
  _count?: { items: number };
}

export interface SupplementOption {
  id: string;
  name: string;
  price: number;
  isDefault: boolean;
}

export interface SupplementGroup {
  id: string;
  menuItemId: string;
  name: string;
  required: boolean;
  multiple: boolean;
  minSelect: number;
  maxSelect: number;
  options: SupplementOption[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  categoryId: string;
  category?: MenuCategory;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  isAvailable: boolean;
  isHalal: boolean;
  isVegetarian: boolean;
  calories?: number;
  allergens: string[];
  rating: number;
  totalRatings: number;
  sortOrder: number;
  supplementGroups?: SupplementGroup[];
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  supplements?: unknown;
  notes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user?: Pick<User, 'id' | 'fullName' | 'email' | 'phone'>;
  restaurantId: string;
  restaurant?: Pick<Restaurant, 'id' | 'name' | 'logoUrl'>;
  status: OrderStatus;
  type: OrderType;
  deliveryAddress?: { street: string; city: string; postalCode: string } | null;
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
  notes?: string;
  estimatedTime?: number;
  items: OrderItem[];
  payment?: { status: PaymentStatus; method: PaymentMethod };
  createdAt: string;
  updatedAt: string;
  driverId?: string;
  driver?: Pick<Driver, 'id' | 'fullName' | 'phone'>;
}

export interface Driver {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  vehicleType: 'BIKE' | 'SCOOTER' | 'CAR';
  vehiclePlate: string;
  isOnline: boolean;
  isVerified: boolean;
  rating: number;
  totalDeliveries: number;
  currentOrderId?: string;
  joinedAt: string;
}

export interface Promotion {
  id: string;
  restaurantId: string;
  title: string;
  description?: string;
  imageUrl?: string;
  discountType: 'PERCENTAGE' | 'FIXED';
  discountValue: number;
  code?: string;
  minOrderAmount?: number;
  maxUses?: number;
  usedCount: number;
  isActive: boolean;
  startsAt: string;
  endsAt: string;
  createdAt: string;
}

// ─── Analytics ─────────────────────────────────────────────────────────────

export interface RevenueDataPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface TopProduct {
  id: string;
  name: string;
  imageUrl?: string;
  totalOrders: number;
  totalRevenue: number;
}

export interface TopCategory {
  id: string;
  name: string;
  emoji?: string;
  totalOrders: number;
  percentage: number;
}

export interface AnalyticsSummary {
  revenue: { today: number; thisWeek: number; thisMonth: number; trend: number };
  orders: { today: number; thisWeek: number; thisMonth: number; trend: number };
  customers: { active: number; new: number; trend: number };
  avgBasket: { value: number; trend: number };
  revenueChart: RevenueDataPoint[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  topProducts: TopProduct[];
  topCategories: TopCategory[];
}

// ─── UI helpers ────────────────────────────────────────────────────────────

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
