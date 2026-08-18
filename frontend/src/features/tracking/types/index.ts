export type TrackingStatus =
  | 'ORDER_CONFIRMED'
  | 'PREPARING'
  | 'READY'
  | 'DRIVER_ASSIGNED'
  | 'DRIVER_ARRIVING'
  | 'DELIVERED';

export interface GeoCoordinate {
  latitude: number;
  longitude: number;
}

export interface DriverInfo {
  name: string;
  phone: string;
  rating: number;
  vehicleType: 'BIKE' | 'SCOOTER' | 'CAR';
  vehiclePlate: string;
  avatarUrl?: string;
}

export interface TrackingState {
  status: TrackingStatus;
  driverLocation: GeoCoordinate | null;
  driverInfo: DriverInfo | null;
  etaMinutes: number | null;
  isConnected: boolean;
  lastUpdated: string | null;
}

export interface RouteGeometry {
  type: 'LineString';
  coordinates: [number, number][]; // [lng, lat] pairs (GeoJSON order)
}

// Maps DB / backend OrderStatus to TrackingStatus displayed to customer
export const DB_TO_TRACKING: Record<string, TrackingStatus> = {
  CONFIRMED: 'ORDER_CONFIRMED',
  PREPARING: 'PREPARING',
  READY: 'READY',
  OUT_FOR_DELIVERY: 'DRIVER_ASSIGNED',
  DELIVERED: 'DELIVERED',
};

export interface TrackingStep {
  id: TrackingStatus;
  label: string;
  description: string;
  icon: string;
  showDriver: boolean; // whether driver location is relevant at this step
}

export const TRACKING_STEPS: TrackingStep[] = [
  {
    id: 'ORDER_CONFIRMED',
    label: 'Commande confirmée',
    description: 'Le restaurant a accepté votre commande.',
    icon: '✅',
    showDriver: false,
  },
  {
    id: 'PREPARING',
    label: 'En préparation',
    description: 'Votre commande est en cours de préparation.',
    icon: '👨‍🍳',
    showDriver: false,
  },
  {
    id: 'READY',
    label: 'Prête',
    description: 'Votre commande est prête pour la collecte.',
    icon: '🍔',
    showDriver: false,
  },
  {
    id: 'DRIVER_ASSIGNED',
    label: 'Livreur assigné',
    description: 'Un livreur se dirige vers le restaurant.',
    icon: '🛵',
    showDriver: true,
  },
  {
    id: 'DRIVER_ARRIVING',
    label: 'En route',
    description: 'Votre livreur arrive avec votre commande.',
    icon: '📍',
    showDriver: true,
  },
  {
    id: 'DELIVERED',
    label: 'Livrée',
    description: 'Commande livrée ! Bon appétit 🎉',
    icon: '🎉',
    showDriver: false,
  },
];
