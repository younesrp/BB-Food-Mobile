import { get, post, patch } from '@/lib/api';
import type { DriverOrder, DriverProfile, DriverEarnings, EarningEntry, GeoLocation, OrderStatus } from '../types';

// Mock data for development — replace with real API calls
const MOCK_DELAY = 600;
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

const mockOrders: DriverOrder[] = [
  {
    id: 'ord-001',
    orderNumber: '#4521',
    status: 'NEW',
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
    restaurantId: 'rest-1',
    restaurantName: 'Burger Palace',
    restaurantAddress: '12 Rue de Rivoli, 75001 Paris',
    restaurantLocation: { latitude: 48.8566, longitude: 2.3522 },
    customerId: 'cust-1',
    customerName: 'Sophie Martin',
    customerPhone: '+33 6 12 34 56 78',
    deliveryAddress: '45 Avenue des Champs-Élysées, 75008 Paris',
    deliveryLocation: { latitude: 48.8698, longitude: 2.3078 },
    items: [
      { id: 'i1', name: 'Double Smash Burger', quantity: 2, price: 12.9 },
      { id: 'i2', name: 'Frites Maison', quantity: 2, price: 4.5 },
      { id: 'i3', name: 'Coca-Cola', quantity: 2, price: 3.0 },
    ],
    subtotal: 46.8,
    deliveryFee: 3.5,
    total: 50.3,
    driverEarning: 5.2,
    distanceKm: 2.4,
    estimatedMinutes: 18,
  },
  {
    id: 'ord-002',
    orderNumber: '#4522',
    status: 'NEW',
    createdAt: new Date(Date.now() - 5 * 60000).toISOString(),
    restaurantId: 'rest-2',
    restaurantName: 'Sushi Sakura',
    restaurantAddress: '8 Rue Saint-Anne, 75001 Paris',
    restaurantLocation: { latitude: 48.8643, longitude: 2.3342 },
    customerId: 'cust-2',
    customerName: 'Yann Bernard',
    customerPhone: '+33 6 98 76 54 32',
    deliveryAddress: '10 Place de la Bastille, 75011 Paris',
    deliveryLocation: { latitude: 48.8533, longitude: 2.3692 },
    items: [
      { id: 'i4', name: 'Assortiment Sushis 24 pièces', quantity: 1, price: 26.5 },
      { id: 'i5', name: 'Miso Soupe', quantity: 2, price: 3.5 },
    ],
    subtotal: 33.5,
    deliveryFee: 4.0,
    total: 37.5,
    driverEarning: 4.8,
    distanceKm: 3.1,
    estimatedMinutes: 22,
  },
  {
    id: 'ord-003',
    orderNumber: '#4523',
    status: 'NEW',
    createdAt: new Date(Date.now() - 1 * 60000).toISOString(),
    restaurantId: 'rest-3',
    restaurantName: 'Pizza Napoli',
    restaurantAddress: '3 Place de Clichy, 75018 Paris',
    restaurantLocation: { latitude: 48.8837, longitude: 2.3297 },
    customerId: 'cust-3',
    customerName: 'Amina Diallo',
    customerPhone: '+33 6 55 44 33 22',
    deliveryAddress: '22 Rue de Montmartre, 75002 Paris',
    deliveryLocation: { latitude: 48.8636, longitude: 2.3476 },
    items: [
      { id: 'i6', name: 'Pizza Margherita XL', quantity: 1, price: 18.0 },
      { id: 'i7', name: 'Tiramisu', quantity: 2, price: 6.5 },
    ],
    subtotal: 31.0,
    deliveryFee: 2.9,
    total: 33.9,
    driverEarning: 4.1,
    distanceKm: 1.8,
    estimatedMinutes: 14,
  },
];

const mockHistory: DriverOrder[] = [
  {
    id: 'ord-h-001',
    orderNumber: '#4510',
    status: 'DELIVERED',
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    deliveredAt: new Date(Date.now() - 1.5 * 3600000).toISOString(),
    restaurantId: 'rest-1',
    restaurantName: 'Burger Palace',
    restaurantAddress: '12 Rue de Rivoli, 75001 Paris',
    restaurantLocation: { latitude: 48.8566, longitude: 2.3522 },
    customerId: 'cust-4',
    customerName: 'Marc Leroy',
    customerPhone: '+33 6 11 22 33 44',
    deliveryAddress: '5 Rue du Faubourg Saint-Antoine, 75011 Paris',
    deliveryLocation: { latitude: 48.8527, longitude: 2.3712 },
    items: [{ id: 'i8', name: 'Chicken Burger', quantity: 1, price: 11.5 }],
    subtotal: 11.5,
    deliveryFee: 2.5,
    total: 14.0,
    driverEarning: 3.9,
    distanceKm: 2.8,
    estimatedMinutes: 20,
    acceptedAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    collectedAt: new Date(Date.now() - 1.8 * 3600000).toISOString(),
  },
  {
    id: 'ord-h-002',
    orderNumber: '#4498',
    status: 'DELIVERED',
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    deliveredAt: new Date(Date.now() - 4.5 * 3600000).toISOString(),
    restaurantId: 'rest-4',
    restaurantName: 'Kebab Express',
    restaurantAddress: '55 Rue de la Roquette, 75011 Paris',
    restaurantLocation: { latitude: 48.8548, longitude: 2.3759 },
    customerId: 'cust-5',
    customerName: 'Lucas Petit',
    customerPhone: '+33 6 77 88 99 00',
    deliveryAddress: '30 Rue Oberkampf, 75011 Paris',
    deliveryLocation: { latitude: 48.8638, longitude: 2.3786 },
    items: [
      { id: 'i9', name: 'Kebab Assiette', quantity: 2, price: 12.0 },
      { id: 'i10', name: 'Boisson', quantity: 2, price: 2.5 },
    ],
    subtotal: 29.0,
    deliveryFee: 3.0,
    total: 32.0,
    driverEarning: 4.5,
    distanceKm: 1.5,
    estimatedMinutes: 12,
    acceptedAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    collectedAt: new Date(Date.now() - 4.8 * 3600000).toISOString(),
  },
  {
    id: 'ord-h-003',
    orderNumber: '#4485',
    status: 'DELIVERED',
    createdAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    deliveredAt: new Date(Date.now() - 23 * 3600000).toISOString(),
    restaurantId: 'rest-2',
    restaurantName: 'Sushi Sakura',
    restaurantAddress: '8 Rue Saint-Anne, 75001 Paris',
    restaurantLocation: { latitude: 48.8643, longitude: 2.3342 },
    customerId: 'cust-6',
    customerName: 'Claire Rousseau',
    customerPhone: '+33 6 44 55 66 77',
    deliveryAddress: '14 Rue de Bretagne, 75003 Paris',
    deliveryLocation: { latitude: 48.8614, longitude: 2.3613 },
    items: [{ id: 'i11', name: 'Plateau Sushis 30 pièces', quantity: 1, price: 34.0 }],
    subtotal: 34.0,
    deliveryFee: 4.5,
    total: 38.5,
    driverEarning: 6.2,
    distanceKm: 2.2,
    estimatedMinutes: 16,
    acceptedAt: new Date(Date.now() - 24 * 3600000).toISOString(),
    collectedAt: new Date(Date.now() - 23.6 * 3600000).toISOString(),
  },
];

export const DriverService = {
  async login(email: string, password: string): Promise<DriverProfile> {
    await delay(MOCK_DELAY);
    // TODO: wire to real Firebase auth + /drivers/me endpoint
    return {
      id: 'drv-001',
      firebaseUid: 'drv-firebase-uid',
      email,
      fullName: 'Karim Benzali',
      phone: '+33 6 00 11 22 33',
      vehicleType: 'SCOOTER',
      vehiclePlate: 'AB-123-CD',
      rating: 4.8,
      totalDeliveries: 312,
      isVerified: true,
    };
  },

  async getAvailableOrders(): Promise<DriverOrder[]> {
    await delay(MOCK_DELAY);
    // TODO: GET /driver/orders/available
    return mockOrders.filter((o) => o.status === 'NEW');
  },

  async acceptOrder(orderId: string): Promise<DriverOrder> {
    await delay(MOCK_DELAY);
    // TODO: PATCH /driver/orders/:id/accept
    const order = mockOrders.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    return { ...order, status: 'ACCEPTED', acceptedAt: new Date().toISOString() };
  },

  async rejectOrder(orderId: string): Promise<void> {
    await delay(MOCK_DELAY);
    // TODO: PATCH /driver/orders/:id/reject
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<DriverOrder> {
    await delay(MOCK_DELAY);
    // TODO: PATCH /driver/orders/:id/status
    const order = mockOrders.find((o) => o.id === orderId)
      ?? mockHistory.find((o) => o.id === orderId);
    if (!order) throw new Error('Order not found');
    const update: Partial<DriverOrder> = { status };
    if (status === 'COLLECTED') update.collectedAt = new Date().toISOString();
    if (status === 'DELIVERED') update.deliveredAt = new Date().toISOString();
    return { ...order, ...update };
  },

  async sendLocationUpdate(location: GeoLocation): Promise<void> {
    // TODO: POST /driver/location  { lat, lng, timestamp }
    await post('/driver/location', {
      latitude: location.latitude,
      longitude: location.longitude,
      timestamp: new Date().toISOString(),
    }).catch(() => {
      // Silently fail — location updates are best-effort
    });
  },

  async getOrderHistory(): Promise<DriverOrder[]> {
    await delay(MOCK_DELAY);
    // TODO: GET /driver/orders/history
    return mockHistory;
  },

  async getEarnings(): Promise<DriverEarnings> {
    await delay(MOCK_DELAY);
    // TODO: GET /driver/earnings
    return {
      today: 23.4,
      thisWeek: 148.6,
      thisMonth: 612.3,
      total: 4821.9,
      deliveriesToday: 5,
      deliveriesThisWeek: 34,
      averagePerDelivery: 4.37,
    };
  },

  async getEarningHistory(): Promise<EarningEntry[]> {
    await delay(MOCK_DELAY);
    // TODO: GET /driver/earnings/history
    return mockHistory.map((o) => ({
      id: `earn-${o.id}`,
      orderId: o.id,
      orderNumber: o.orderNumber,
      amount: o.driverEarning,
      deliveredAt: o.deliveredAt ?? o.createdAt,
      restaurantName: o.restaurantName,
    }));
  },

  async setOnlineStatus(isOnline: boolean): Promise<void> {
    await delay(300);
    // TODO: PATCH /driver/status  { isOnline }
  },
};
