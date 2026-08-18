// Central mock data — realistic restaurant + menu data for development
// Replace with real API calls in production

export interface MockRestaurant {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  bannerUrl: string;
  cuisine: string[];
  averageRating: number;
  totalReviews: number;
  deliveryFee: number;
  minimumOrder: number;
  estimatedTime: number;
  isOpen: boolean;
  city: string;
  distanceKm: number;
  description: string;
  tags: string[];
}

export interface MockCategory {
  id: string;
  name: string;
  emoji: string;
  imageUrl?: string;
}

export interface MockMenuItem {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  isPopular: boolean;
  isHalal: boolean;
  calories?: number;
  rating: number;
  supplements?: MockSupplementGroup[];
}

export interface MockSupplementGroup {
  id: string;
  name: string;
  required: boolean;
  multiple: boolean;
  options: { id: string; name: string; price: number }[];
}

export const MOCK_CATEGORIES: MockCategory[] = [
  { id: 'c1', name: 'Burgers', emoji: '🍔' },
  { id: 'c2', name: 'Tacos', emoji: '🌮' },
  { id: 'c3', name: 'Sandwichs', emoji: '🥪' },
  { id: 'c4', name: 'Wraps', emoji: '🌯' },
  { id: 'c5', name: 'Poutine', emoji: '🍟' },
  { id: 'c6', name: 'Boxes', emoji: '📦' },
  { id: 'c7', name: 'Desserts', emoji: '🍰' },
  { id: 'c8', name: 'Boissons', emoji: '🥤' },
];

export const MOCK_PROMOTIONS = [
  {
    id: 'p1',
    title: 'Livraison Gratuite',
    subtitle: 'Sur votre première commande',
    code: 'BIENVENUE',
    discount: 100,
    type: 'delivery' as const,
    gradient: ['#E8341C', '#FF7A35'] as const,
    expiresAt: '2026-12-31',
  },
  {
    id: 'p2',
    title: '-20% sur les Burgers',
    subtitle: 'Ce weekend seulement',
    code: 'BURGER20',
    discount: 20,
    type: 'percent' as const,
    gradient: ['#6366F1', '#8B5CF6'] as const,
    expiresAt: '2026-06-22',
  },
  {
    id: 'p3',
    title: 'Combo Familial',
    subtitle: '4 tacos + 4 boissons',
    code: 'FAMILY4',
    discount: 15,
    type: 'combo' as const,
    gradient: ['#0EA5E9', '#6366F1'] as const,
    expiresAt: '2026-06-30',
  },
];

export const MOCK_RESTAURANTS: MockRestaurant[] = [
  {
    id: 'r1',
    name: 'BB Food Paris 15',
    slug: 'bb-food-paris-15',
    logoUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    cuisine: ['Burgers', 'Tacos', 'Fast Food'],
    averageRating: 4.8,
    totalReviews: 1247,
    deliveryFee: 0,
    minimumOrder: 15,
    estimatedTime: 25,
    isOpen: true,
    city: 'Paris',
    distanceKm: 0.8,
    description: 'Le meilleur fast food halal de Paris. Des burgers juteux, des tacos gourmands et des recettes maison.',
    tags: ['Halal', 'Populaire', 'Livraison rapide'],
  },
  {
    id: 'r2',
    name: 'BB Food Paris 11',
    slug: 'bb-food-paris-11',
    logoUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
    cuisine: ['Burgers', 'Sandwichs', 'Snacks'],
    averageRating: 4.6,
    totalReviews: 892,
    deliveryFee: 1.99,
    minimumOrder: 12,
    estimatedTime: 35,
    isOpen: true,
    city: 'Paris',
    distanceKm: 2.3,
    description: 'Saveurs authentiques et produits frais dans le 11e arrondissement.',
    tags: ['Halal', 'Nouveau'],
  },
  {
    id: 'r3',
    name: 'BB Food Vincennes',
    slug: 'bb-food-vincennes',
    logoUrl: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=200&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=80',
    cuisine: ['Tacos', 'Wraps', 'Boxes'],
    averageRating: 4.7,
    totalReviews: 643,
    deliveryFee: 2.49,
    minimumOrder: 18,
    estimatedTime: 40,
    isOpen: false,
    city: 'Vincennes',
    distanceKm: 4.1,
    description: 'Spécialiste des tacos et boxes à Vincennes.',
    tags: ['Halal', 'Fermé'],
  },
];

export const MOCK_MENU_ITEMS: MockMenuItem[] = [
  // Burgers
  {
    id: 'mi1', restaurantId: 'r1', categoryId: 'c1',
    name: 'BB Burger Classic',
    description: 'Steak haché 180g, cheddar fondant, salade, tomate, oignons caramélisés, sauce BB maison, pain brioché toasté.',
    price: 9.90,
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    isPopular: true, isHalal: true, calories: 680, rating: 4.9,
    supplements: [
      {
        id: 'sg1', name: 'Taille', required: true, multiple: false,
        options: [
          { id: 'so1', name: 'Simple', price: 0 },
          { id: 'so2', name: 'Double', price: 2.50 },
          { id: 'so3', name: 'Triple', price: 4.50 },
        ],
      },
      {
        id: 'sg2', name: 'Suppléments', required: false, multiple: true,
        options: [
          { id: 'so4', name: 'Cheddar extra', price: 0.80 },
          { id: 'so5', name: 'Bacon halal', price: 1.20 },
          { id: 'so6', name: 'Avocat', price: 1.50 },
          { id: 'so7', name: 'Oeuf', price: 0.80 },
        ],
      },
      {
        id: 'sg3', name: 'Sauce', required: false, multiple: false,
        options: [
          { id: 'so8', name: 'BB Sauce', price: 0 },
          { id: 'so9', name: 'Samouraï', price: 0 },
          { id: 'so10', name: 'Harissa', price: 0 },
          { id: 'so11', name: 'Blanche', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'mi2', restaurantId: 'r1', categoryId: 'c1',
    name: 'BB Smash Burger',
    description: 'Double smash patty, cheddar américain, cornichons, oignons, moutarde, ketchup maison.',
    price: 11.50,
    imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80',
    isPopular: true, isHalal: true, calories: 820, rating: 4.8,
  },
  {
    id: 'mi3', restaurantId: 'r1', categoryId: 'c1',
    name: 'Chicken Crispy',
    description: 'Filet de poulet crispy, coleslaw maison, cornichons, sauce ranch, pain brioché.',
    price: 10.50,
    imageUrl: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&q=80',
    isPopular: false, isHalal: true, calories: 650, rating: 4.6,
  },
  // Tacos
  {
    id: 'mi4', restaurantId: 'r1', categoryId: 'c2',
    name: 'Tacos 2 Viandes',
    description: 'Galette grillée, 2 viandes au choix, frites, fromage fondu, sauce au choix.',
    price: 8.50,
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',
    isPopular: true, isHalal: true, rating: 4.7,
    supplements: [
      {
        id: 'sg4', name: 'Viandes', required: true, multiple: true,
        options: [
          { id: 'so12', name: 'Bœuf', price: 0 },
          { id: 'so13', name: 'Poulet', price: 0 },
          { id: 'so14', name: 'Merguez', price: 0.50 },
          { id: 'so15', name: 'Cordon Bleu', price: 0 },
        ],
      },
      {
        id: 'sg5', name: 'Sauce', required: true, multiple: false,
        options: [
          { id: 'so16', name: 'Blanche', price: 0 },
          { id: 'so17', name: 'Samouraï', price: 0 },
          { id: 'so18', name: 'Harissa', price: 0 },
          { id: 'so19', name: 'BB Sauce', price: 0 },
        ],
      },
    ],
  },
  {
    id: 'mi5', restaurantId: 'r1', categoryId: 'c2',
    name: 'Tacos 3 Viandes XL',
    description: 'Notre tacos signature XXL avec 3 viandes, extra fromage, frites croustillantes.',
    price: 10.90,
    imageUrl: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=600&q=80',
    isPopular: true, isHalal: true, rating: 4.9,
  },
  // Desserts
  {
    id: 'mi6', restaurantId: 'r1', categoryId: 'c7',
    name: 'Churros Chocolat',
    description: 'Churros chauds, sauce chocolat belge, sucre à la cannelle.',
    price: 4.50,
    imageUrl: 'https://images.unsplash.com/photo-1624371414361-b86e7f85b07b?w=600&q=80',
    isPopular: false, isHalal: true, calories: 320, rating: 4.5,
  },
  // Boissons
  {
    id: 'mi7', restaurantId: 'r1', categoryId: 'c8',
    name: 'Milkshake Maison',
    description: 'Milkshake onctueux, parfum au choix: Vanille, Chocolat, Fraise, Caramel.',
    price: 4.90,
    imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80',
    isPopular: false, isHalal: true, calories: 420, rating: 4.6,
  },
];

export const MOCK_ACTIVE_ORDERS = [
  {
    id: 'o1',
    orderNumber: 'BB-2026-04521',
    restaurantName: 'BB Food Paris 15',
    status: 'PREPARING' as const,
    items: [
      { name: 'BB Burger Classic', quantity: 2, price: 9.90 },
      { name: 'Milkshake Maison', quantity: 2, price: 4.90 },
    ],
    total: 29.60,
    estimatedTime: 15,
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
];

export const MOCK_ORDER_HISTORY = [
  {
    id: 'oh1',
    orderNumber: 'BB-2026-04398',
    restaurantName: 'BB Food Paris 15',
    status: 'DELIVERED' as const,
    total: 22.40,
    itemCount: 3,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'oh2',
    orderNumber: 'BB-2026-04201',
    restaurantName: 'BB Food Paris 11',
    status: 'DELIVERED' as const,
    total: 18.90,
    itemCount: 2,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'oh3',
    orderNumber: 'BB-2026-03988',
    restaurantName: 'BB Food Paris 15',
    status: 'CANCELLED' as const,
    total: 31.50,
    itemCount: 4,
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
