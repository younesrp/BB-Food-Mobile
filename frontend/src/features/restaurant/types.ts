export interface RestaurantSummary {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  cuisine: string[];
  averageRating: number;
  totalReviews: number;
  deliveryFee: number;
  minimumOrder: number;
  estimatedTime: number;
  isOpen: boolean;
  city: string;
  latitude: number;
  longitude: number;
  distanceKm?: number;
}

export interface RestaurantDetail extends RestaurantSummary {
  description?: string | null;
  categories: MenuCategoryWithItems[];
  tables: TableSummary[];
}

export interface MenuCategoryWithItems {
  id: string;
  name: string;
  slug: string;
  imageUrl?: string | null;
  menuItems: MenuItemSummary[];
}

export interface MenuItemSummary {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  imageUrl?: string | null;
  isAvailable: boolean;
  isPopular: boolean;
  isHalal: boolean;
  isVegetarian: boolean;
  supplementGroups: SupplementGroupSummary[];
}

export interface SupplementGroupSummary {
  id: string;
  name: string;
  required: boolean;
  multiple: boolean;
  options: SupplementOptionSummary[];
}

export interface SupplementOptionSummary {
  id: string;
  name: string;
  price: number;
}

export interface TableSummary {
  id: string;
  tableNumber: string;
  qrCodeUrl?: string | null;
}
