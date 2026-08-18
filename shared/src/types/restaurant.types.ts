export interface RestaurantBase {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  cuisine: string[];
  city: string;
  latitude: number;
  longitude: number;
  deliveryFee: number;
  minimumOrder: number;
  estimatedTime: number;
  averageRating: number;
  totalReviews: number;
  isOpen: boolean;
  isActive: boolean;
  isVerified: boolean;
}

export interface MenuCategoryBase {
  id: string;
  restaurantId: string;
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  sortOrder: number;
}

export interface MenuItemBase {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  imageUrl?: string | null;
  isAvailable: boolean;
  isPopular: boolean;
  isHalal: boolean;
  isVegetarian: boolean;
  allergens: string[];
  calories?: number | null;
}

export interface SupplementGroupBase {
  id: string;
  menuItemId: string;
  name: string;
  required: boolean;
  multiple: boolean;
  minSelect: number;
  maxSelect?: number | null;
}

export interface SupplementOptionBase {
  id: string;
  groupId: string;
  name: string;
  price: number;
  isDefault: boolean;
}
