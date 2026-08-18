import type { GeoCoordinate, RouteGeometry, TrackingStatus } from '@/features/tracking/types';

export interface TrackingMapProps {
  mapCenter: [number, number];
  mapZoom: number;
  routeGeometry: RouteGeometry | null;
  driverLocation: GeoCoordinate | null;
  restaurantLocation: GeoCoordinate;
  customerLocation: GeoCoordinate;
  showDriver: boolean;
  isDelivered: boolean;
  status: TrackingStatus;
  statusLabel?: string;
}
