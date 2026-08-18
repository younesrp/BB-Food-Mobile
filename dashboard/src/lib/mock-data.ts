import type {
  Order, MenuItem, MenuCategory, Driver, Promotion, User,
  AnalyticsSummary, SupplementGroup,
} from '@/types';

const now = new Date();
const d = (daysAgo: number, hoursAgo = 0) =>
  new Date(now.getTime() - daysAgo * 86400000 - hoursAgo * 3600000).toISOString();

// ─── Categories ──────────────────────────────────────────────────────────────

export const MOCK_CATEGORIES: MenuCategory[] = [
  { id: 'cat-1', restaurantId: 'rest-1', name: 'Burgers', slug: 'burgers', emoji: '🍔', sortOrder: 1, isActive: true, _count: { items: 8 } },
  { id: 'cat-2', restaurantId: 'rest-1', name: 'Sandwichs', slug: 'sandwichs', emoji: '🥪', sortOrder: 2, isActive: true, _count: { items: 5 } },
  { id: 'cat-3', restaurantId: 'rest-1', name: 'Salades', slug: 'salades', emoji: '🥗', sortOrder: 3, isActive: true, _count: { items: 4 } },
  { id: 'cat-4', restaurantId: 'rest-1', name: 'Frites & Accompagnements', slug: 'frites', emoji: '🍟', sortOrder: 4, isActive: true, _count: { items: 6 } },
  { id: 'cat-5', restaurantId: 'rest-1', name: 'Boissons', slug: 'boissons', emoji: '🥤', sortOrder: 5, isActive: true, _count: { items: 10 } },
  { id: 'cat-6', restaurantId: 'rest-1', name: 'Desserts', slug: 'desserts', emoji: '🍰', sortOrder: 6, isActive: false, _count: { items: 3 } },
];

// ─── Supplement Groups ───────────────────────────────────────────────────────

export const MOCK_SUPPLEMENT_GROUPS: SupplementGroup[] = [
  {
    id: 'sg-1', menuItemId: 'item-1', name: 'Cuisson', required: true, multiple: false, minSelect: 1, maxSelect: 1,
    options: [
      { id: 'so-1', name: 'Saignant', price: 0, isDefault: false },
      { id: 'so-2', name: 'À point', price: 0, isDefault: true },
      { id: 'so-3', name: 'Bien cuit', price: 0, isDefault: false },
    ],
  },
  {
    id: 'sg-2', menuItemId: 'item-1', name: 'Suppléments', required: false, multiple: true, minSelect: 0, maxSelect: 4,
    options: [
      { id: 'so-4', name: 'Double viande', price: 3.5, isDefault: false },
      { id: 'so-5', name: 'Fromage supp.', price: 1.5, isDefault: false },
      { id: 'so-6', name: 'Bacon', price: 2.0, isDefault: false },
      { id: 'so-7', name: 'Oeuf', price: 1.0, isDefault: false },
    ],
  },
  {
    id: 'sg-3', menuItemId: 'item-2', name: 'Taille', required: true, multiple: false, minSelect: 1, maxSelect: 1,
    options: [
      { id: 'so-8', name: 'Regular', price: 0, isDefault: true },
      { id: 'so-9', name: 'Large (+50cl)', price: 1.0, isDefault: false },
    ],
  },
];

// ─── Products ────────────────────────────────────────────────────────────────

export const MOCK_PRODUCTS: MenuItem[] = [
  {
    id: 'item-1', restaurantId: 'rest-1', categoryId: 'cat-1', name: 'BB Burger Classic',
    description: 'Steak haché 180g, cheddar, salade, tomate, oignons, sauce maison.',
    price: 12.9, imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
    isAvailable: true, isHalal: true, isVegetarian: false, calories: 650,
    allergens: ['gluten', 'lactose', 'oeufs'], rating: 4.8, totalRatings: 234, sortOrder: 1,
    supplementGroups: MOCK_SUPPLEMENT_GROUPS.filter(sg => sg.menuItemId === 'item-1'),
  },
  {
    id: 'item-2', restaurantId: 'rest-1', categoryId: 'cat-1', name: 'BB Burger Spicy',
    description: 'Steak haché épicé 180g, jalapeños, sauce piquante, cheddar fondu.',
    price: 13.9, imageUrl: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80',
    isAvailable: true, isHalal: true, isVegetarian: false, calories: 720,
    allergens: ['gluten', 'lactose'], rating: 4.7, totalRatings: 156, sortOrder: 2,
    supplementGroups: [],
  },
  {
    id: 'item-3', restaurantId: 'rest-1', categoryId: 'cat-1', name: 'Smash Burger Double',
    description: 'Double smash patty, sauce secrète, pickles, oignons caramélisés.',
    price: 15.9, imageUrl: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=400&q=80',
    isAvailable: true, isHalal: true, isVegetarian: false, calories: 850,
    allergens: ['gluten', 'lactose'], rating: 4.9, totalRatings: 312, sortOrder: 3,
    supplementGroups: [],
  },
  {
    id: 'item-4', restaurantId: 'rest-1', categoryId: 'cat-4', name: 'Frites Maison',
    description: 'Frites fraîches au sel de mer et herbes.',
    price: 4.5, imageUrl: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
    isAvailable: true, isHalal: true, isVegetarian: true, calories: 380,
    allergens: ['gluten'], rating: 4.6, totalRatings: 198, sortOrder: 1,
    supplementGroups: [],
  },
  {
    id: 'item-5', restaurantId: 'rest-1', categoryId: 'cat-5', name: 'Milkshake Maison',
    description: 'Vanille, chocolat ou fraise. Préparé à la commande.',
    price: 6.5, imageUrl: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80',
    isAvailable: true, isHalal: true, isVegetarian: true, calories: 420,
    allergens: ['lactose'], rating: 4.8, totalRatings: 143, sortOrder: 1,
    supplementGroups: [],
  },
  {
    id: 'item-6', restaurantId: 'rest-1', categoryId: 'cat-6', name: 'Brownie Fondant',
    description: 'Brownie chocolat intense, coeur fondant, boule de glace vanille.',
    price: 5.9, imageUrl: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&q=80',
    isAvailable: false, isHalal: true, isVegetarian: true, calories: 480,
    allergens: ['gluten', 'lactose', 'oeufs'], rating: 4.9, totalRatings: 89, sortOrder: 1,
    supplementGroups: [],
  },
];

// ─── Drivers ─────────────────────────────────────────────────────────────────

export const MOCK_DRIVERS: Driver[] = [
  { id: 'drv-1', fullName: 'Karim Benzali', email: 'karim@bbfood.fr', phone: '+33 6 12 34 56 78', vehicleType: 'SCOOTER', vehiclePlate: 'AB-123-CD', isOnline: true, isVerified: true, rating: 4.9, totalDeliveries: 312, joinedAt: d(90) },
  { id: 'drv-2', fullName: 'Mehdi Ouali', email: 'mehdi@bbfood.fr', phone: '+33 6 23 45 67 89', vehicleType: 'BIKE', vehiclePlate: '—', isOnline: true, isVerified: true, rating: 4.7, totalDeliveries: 189, currentOrderId: 'ord-3', joinedAt: d(60) },
  { id: 'drv-3', fullName: 'Youssef Alami', email: 'youssef@bbfood.fr', phone: '+33 6 34 56 78 90', vehicleType: 'SCOOTER', vehiclePlate: 'EF-456-GH', isOnline: false, isVerified: true, rating: 4.8, totalDeliveries: 241, joinedAt: d(120) },
  { id: 'drv-4', fullName: 'Samir Daoudi', email: 'samir@bbfood.fr', phone: '+33 6 45 67 89 01', vehicleType: 'CAR', vehiclePlate: 'IJ-789-KL', isOnline: true, isVerified: false, rating: 4.5, totalDeliveries: 78, joinedAt: d(30) },
];

// ─── Customers ───────────────────────────────────────────────────────────────

export const MOCK_CUSTOMERS: User[] = [
  { id: 'usr-1', firebaseUid: 'f1', email: 'sophie.martin@email.fr', fullName: 'Sophie Martin', phone: '+33 6 11 22 33 44', role: 'CUSTOMER', createdAt: d(180), updatedAt: d(1), _count: { orders: 14 } },
  { id: 'usr-2', firebaseUid: 'f2', email: 'yann.bernard@email.fr', fullName: 'Yann Bernard', phone: '+33 6 22 33 44 55', role: 'CUSTOMER', createdAt: d(90), updatedAt: d(2), _count: { orders: 8 } },
  { id: 'usr-3', firebaseUid: 'f3', email: 'amina.diallo@email.fr', fullName: 'Amina Diallo', phone: '+33 6 33 44 55 66', role: 'CUSTOMER', createdAt: d(45), updatedAt: d(0, 3), _count: { orders: 22 } },
  { id: 'usr-4', firebaseUid: 'f4', email: 'marc.leroy@email.fr', fullName: 'Marc Leroy', phone: '+33 6 44 55 66 77', role: 'CUSTOMER', createdAt: d(200), updatedAt: d(5), _count: { orders: 5 } },
  { id: 'usr-5', firebaseUid: 'f5', email: 'claire.rousseau@email.fr', fullName: 'Claire Rousseau', phone: '+33 6 55 66 77 88', role: 'CUSTOMER', createdAt: d(15), updatedAt: d(0, 1), _count: { orders: 3 } },
  { id: 'usr-6', firebaseUid: 'f6', email: 'lucas.petit@email.fr', fullName: 'Lucas Petit', role: 'CUSTOMER', createdAt: d(300), updatedAt: d(10), _count: { orders: 31 } },
];

// ─── Orders ──────────────────────────────────────────────────────────────────

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord-1', orderNumber: 'BB-2026-04521', userId: 'usr-3', restaurantId: 'rest-1',
    user: { id: 'usr-3', fullName: 'Amina Diallo', email: 'amina.diallo@email.fr', phone: '+33 6 33 44 55 66' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'PREPARING', type: 'DELIVERY',
    deliveryAddress: { street: '45 Av. des Champs-Élysées', city: 'Paris', postalCode: '75008' },
    subtotal: 29.8, deliveryFee: 3.5, tax: 0, discount: 0, total: 33.3,
    items: [
      { id: 'oi-1', menuItemId: 'item-1', name: 'BB Burger Classic', unitPrice: 12.9, quantity: 2, totalPrice: 25.8 },
      { id: 'oi-2', menuItemId: 'item-4', name: 'Frites Maison', unitPrice: 4.0, quantity: 1, totalPrice: 4.0 },
    ],
    payment: { status: 'PAID', method: 'CARD' },
    createdAt: d(0, 0.1), updatedAt: d(0, 0.05),
  },
  {
    id: 'ord-2', orderNumber: 'BB-2026-04520', userId: 'usr-1', restaurantId: 'rest-1',
    user: { id: 'usr-1', fullName: 'Sophie Martin', email: 'sophie.martin@email.fr', phone: '+33 6 11 22 33 44' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'READY', type: 'DELIVERY',
    deliveryAddress: { street: '12 Rue de Rivoli', city: 'Paris', postalCode: '75001' },
    subtotal: 42.6, deliveryFee: 3.5, tax: 0, discount: 5, total: 41.1,
    items: [
      { id: 'oi-3', menuItemId: 'item-3', name: 'Smash Burger Double', unitPrice: 15.9, quantity: 2, totalPrice: 31.8 },
      { id: 'oi-4', menuItemId: 'item-5', name: 'Milkshake Maison', unitPrice: 6.5, quantity: 1, totalPrice: 6.5 },
      { id: 'oi-5', menuItemId: 'item-4', name: 'Frites Maison', unitPrice: 4.3, quantity: 1, totalPrice: 4.3 },
    ],
    payment: { status: 'PAID', method: 'APPLE_PAY' },
    createdAt: d(0, 0.3), updatedAt: d(0, 0.2),
  },
  {
    id: 'ord-3', orderNumber: 'BB-2026-04519', userId: 'usr-2', restaurantId: 'rest-1',
    user: { id: 'usr-2', fullName: 'Yann Bernard', email: 'yann.bernard@email.fr', phone: '+33 6 22 33 44 55' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'OUT_FOR_DELIVERY', type: 'DELIVERY',
    deliveryAddress: { street: '8 Rue Saint-Anne', city: 'Paris', postalCode: '75001' },
    subtotal: 27.8, deliveryFee: 3.5, tax: 0, discount: 0, total: 31.3,
    items: [
      { id: 'oi-6', menuItemId: 'item-2', name: 'BB Burger Spicy', unitPrice: 13.9, quantity: 2, totalPrice: 27.8 },
    ],
    payment: { status: 'PAID', method: 'CARD' },
    driverId: 'drv-2',
    driver: { id: 'drv-2', fullName: 'Mehdi Ouali', phone: '+33 6 23 45 67 89' },
    createdAt: d(0, 0.5), updatedAt: d(0, 0.3),
  },
  {
    id: 'ord-4', orderNumber: 'BB-2026-04518', userId: 'usr-6', restaurantId: 'rest-1',
    user: { id: 'usr-6', fullName: 'Lucas Petit', email: 'lucas.petit@email.fr' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'DELIVERED', type: 'DELIVERY',
    deliveryAddress: { street: '30 Rue Oberkampf', city: 'Paris', postalCode: '75011' },
    subtotal: 39.5, deliveryFee: 3.5, tax: 0, discount: 0, total: 43.0,
    items: [
      { id: 'oi-7', menuItemId: 'item-1', name: 'BB Burger Classic', unitPrice: 12.9, quantity: 3, totalPrice: 38.7 },
    ],
    payment: { status: 'PAID', method: 'CARD' },
    driverId: 'drv-1',
    driver: { id: 'drv-1', fullName: 'Karim Benzali', phone: '+33 6 12 34 56 78' },
    createdAt: d(0, 1.5), updatedAt: d(0, 1),
  },
  {
    id: 'ord-5', orderNumber: 'BB-2026-04517', userId: 'usr-4', restaurantId: 'rest-1',
    user: { id: 'usr-4', fullName: 'Marc Leroy', email: 'marc.leroy@email.fr', phone: '+33 6 44 55 66 77' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'CANCELLED', type: 'DELIVERY',
    deliveryAddress: { street: '5 Rue du Faubourg', city: 'Paris', postalCode: '75011' },
    subtotal: 15.9, deliveryFee: 3.5, tax: 0, discount: 0, total: 19.4,
    items: [
      { id: 'oi-8', menuItemId: 'item-3', name: 'Smash Burger Double', unitPrice: 15.9, quantity: 1, totalPrice: 15.9 },
    ],
    payment: { status: 'FAILED', method: 'CARD' },
    createdAt: d(1), updatedAt: d(1),
  },
  {
    id: 'ord-6', orderNumber: 'BB-2026-04516', userId: 'usr-5', restaurantId: 'rest-1',
    user: { id: 'usr-5', fullName: 'Claire Rousseau', email: 'claire.rousseau@email.fr' },
    restaurant: { id: 'rest-1', name: 'BB Food Paris 15', logoUrl: '' },
    status: 'CONFIRMED', type: 'TAKEAWAY',
    subtotal: 22.8, deliveryFee: 0, tax: 0, discount: 0, total: 22.8,
    items: [
      { id: 'oi-9', menuItemId: 'item-1', name: 'BB Burger Classic', unitPrice: 12.9, quantity: 1, totalPrice: 12.9 },
      { id: 'oi-10', menuItemId: 'item-5', name: 'Milkshake Maison', unitPrice: 6.5, quantity: 1, totalPrice: 6.5 },
      { id: 'oi-11', menuItemId: 'item-4', name: 'Frites Maison', unitPrice: 3.4, quantity: 1, totalPrice: 3.4 },
    ],
    payment: { status: 'PAID', method: 'GOOGLE_PAY' },
    createdAt: d(0, 0.2), updatedAt: d(0, 0.15),
  },
];

// ─── Promotions ──────────────────────────────────────────────────────────────

export const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: 'promo-1', restaurantId: 'rest-1', title: 'Happy Hour -20%',
    description: 'Réduction de 20% sur toute la carte, tous les jours de 14h à 17h.',
    imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    discountType: 'PERCENTAGE', discountValue: 20, code: 'HAPPY20',
    minOrderAmount: 15, maxUses: 500, usedCount: 312, isActive: true,
    startsAt: d(30), endsAt: new Date(now.getTime() + 30 * 86400000).toISOString(), createdAt: d(30),
  },
  {
    id: 'promo-2', restaurantId: 'rest-1', title: 'Livraison offerte',
    description: 'Frais de livraison offerts pour toute commande supérieure à 20€.',
    discountType: 'FIXED', discountValue: 3.5, code: 'LIVRGRATUIT',
    minOrderAmount: 20, isActive: true, usedCount: 189,
    startsAt: d(14), endsAt: new Date(now.getTime() + 14 * 86400000).toISOString(), createdAt: d(14),
  },
  {
    id: 'promo-3', restaurantId: 'rest-1', title: 'Menu étudiant -15%',
    description: 'Offre réservée aux étudiants sur présentation de leur carte.',
    discountType: 'PERCENTAGE', discountValue: 15, code: 'ETUDIANT15',
    minOrderAmount: 10, maxUses: 200, usedCount: 200, isActive: false,
    startsAt: d(60), endsAt: d(5), createdAt: d(60),
  },
];

// ─── Analytics ───────────────────────────────────────────────────────────────

const generateRevenue = () => {
  const points = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now.getTime() - i * 86400000);
    points.push({
      date: date.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric' }),
      revenue: Math.round((800 + Math.random() * 600) * 100) / 100,
      orders: Math.floor(20 + Math.random() * 30),
    });
  }
  return points;
};

export const MOCK_ANALYTICS: AnalyticsSummary = {
  revenue: { today: 1243.5, thisWeek: 8421.0, thisMonth: 34180.0, trend: 12.4 },
  orders: { today: 34, thisWeek: 241, thisMonth: 980, trend: 8.2 },
  customers: { active: 156, new: 23, trend: 15.1 },
  avgBasket: { value: 36.6, trend: 3.8 },
  revenueChart: generateRevenue(),
  ordersByStatus: [
    { status: 'DELIVERED', count: 18 },
    { status: 'PREPARING', count: 6 },
    { status: 'OUT_FOR_DELIVERY', count: 4 },
    { status: 'CONFIRMED', count: 3 },
    { status: 'PENDING', count: 2 },
    { status: 'CANCELLED', count: 1 },
  ],
  topProducts: [
    { id: 'item-3', name: 'Smash Burger Double', totalOrders: 312, totalRevenue: 4960.8 },
    { id: 'item-1', name: 'BB Burger Classic', totalOrders: 289, totalRevenue: 3728.1 },
    { id: 'item-2', name: 'BB Burger Spicy', totalOrders: 201, totalRevenue: 2793.9 },
    { id: 'item-5', name: 'Milkshake Maison', totalOrders: 178, totalRevenue: 1157.0 },
    { id: 'item-4', name: 'Frites Maison', totalOrders: 156, totalRevenue: 702.0 },
  ],
  topCategories: [
    { id: 'cat-1', name: 'Burgers', emoji: '🍔', totalOrders: 802, percentage: 58 },
    { id: 'cat-5', name: 'Boissons', emoji: '🥤', totalOrders: 334, percentage: 24 },
    { id: 'cat-4', name: 'Frites', emoji: '🍟', totalOrders: 156, percentage: 11 },
    { id: 'cat-6', name: 'Desserts', emoji: '🍰', totalOrders: 97, percentage: 7 },
  ],
};
