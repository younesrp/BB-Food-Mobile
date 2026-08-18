import { useEffect, useRef, useState, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';
import { getAuth } from 'firebase/auth';
import type { TrackingStatus, DriverInfo, GeoCoordinate, RouteGeometry } from '../types';
import { DB_TO_TRACKING } from '../types';
import { fetchRoute, interpolateAlongLine } from '../services/directions.service';

const WS_URL = process.env.EXPO_PUBLIC_API_URL?.replace('/api/v1', '') ?? 'http://localhost:3000';
const IS_DEV = __DEV__;

// ─── Mock simulation data ─────────────────────────────────────────────────────

const MOCK_RESTAURANT: GeoCoordinate = { latitude: 48.8566, longitude: 2.3522 };
const MOCK_CUSTOMER: GeoCoordinate = { latitude: 48.8698, longitude: 2.3078 };

const MOCK_DRIVER: DriverInfo = {
  name: 'Karim B.',
  phone: '+33 6 12 34 56 78',
  rating: 4.9,
  vehicleType: 'SCOOTER',
  vehiclePlate: 'AB-123-CD',
};

// Simulate status progression timeline (ms from start)
const MOCK_STATUS_TIMELINE: Array<{ at: number; status: TrackingStatus; eta?: number }> = [
  { at: 0, status: 'ORDER_CONFIRMED', eta: 28 },
  { at: 3000, status: 'PREPARING', eta: 22 },
  { at: 8000, status: 'READY', eta: 15 },
  { at: 11000, status: 'DRIVER_ASSIGNED', eta: 14 },
  { at: 15000, status: 'DRIVER_ARRIVING', eta: 8 },
  { at: 25000, status: 'DELIVERED' },
];

// ─── Hook ─────────────────────────────────────────────────────────────────────

export interface TrackingData {
  isConnected: boolean;
  status: TrackingStatus;
  driverLocation: GeoCoordinate | null;
  driverInfo: DriverInfo | null;
  etaMinutes: number | null;
  routeGeometry: RouteGeometry | null;
  restaurantLocation: GeoCoordinate;
  customerLocation: GeoCoordinate;
  lastUpdated: string | null;
}

export function useTrackingSocket(
  orderId: string,
  opts?: {
    restaurantLocation?: GeoCoordinate;
    customerLocation?: GeoCoordinate;
  },
): TrackingData {
  const restaurantLocation = opts?.restaurantLocation ?? MOCK_RESTAURANT;
  const customerLocation = opts?.customerLocation ?? MOCK_CUSTOMER;

  const [isConnected, setIsConnected] = useState(false);
  const [status, setStatus] = useState<TrackingStatus>('ORDER_CONFIRMED');
  const [driverLocation, setDriverLocation] = useState<GeoCoordinate | null>(null);
  const [driverInfo, setDriverInfo] = useState<DriverInfo | null>(null);
  const [etaMinutes, setEtaMinutes] = useState<number | null>(28);
  const [routeGeometry, setRouteGeometry] = useState<RouteGeometry | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);

  const socketRef = useRef<Socket | null>(null);
  const simTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const routeRef = useRef<RouteGeometry | null>(null);
  const simProgressRef = useRef(0);

  // ── Fetch and cache route geometry ────────────────────────────────────────
  const loadRoute = useCallback(async (from: GeoCoordinate, to: GeoCoordinate) => {
    const result = await fetchRoute(from, to);
    routeRef.current = result.geometry;
    setRouteGeometry(result.geometry);
    if (result.durationSeconds > 0) {
      setEtaMinutes(Math.ceil(result.durationSeconds / 60));
    }
  }, []);

  // ── Mock simulation ────────────────────────────────────────────────────────
  const startMockSimulation = useCallback(async () => {
    setIsConnected(true);

    // Fetch route from restaurant → customer
    await loadRoute(restaurantLocation, customerLocation);

    const startTime = Date.now();

    // Schedule status transitions
    MOCK_STATUS_TIMELINE.forEach(({ at, status: s, eta }) => {
      const t = setTimeout(() => {
        setStatus(s);
        if (eta !== undefined) setEtaMinutes(eta);
        setLastUpdated(new Date().toISOString());

        if (s === 'DRIVER_ASSIGNED' || s === 'DRIVER_ARRIVING') {
          setDriverInfo(MOCK_DRIVER);
          // Start driver at restaurant
          setDriverLocation({ ...restaurantLocation });
        }

        if (s === 'DELIVERED') {
          setDriverLocation(null);
          if (simIntervalRef.current) {
            clearInterval(simIntervalRef.current);
            simIntervalRef.current = null;
          }
        }
      }, at);
      simTimersRef.current.push(t);
    });

    // Animate driver movement after DRIVER_ASSIGNED (at 11s)
    const driverStartAt = MOCK_STATUS_TIMELINE.find((x) => x.status === 'DRIVER_ASSIGNED')!.at;
    const driverEndAt = MOCK_STATUS_TIMELINE.find((x) => x.status === 'DELIVERED')!.at;
    const driverDuration = driverEndAt - driverStartAt;

    const driverTimer = setTimeout(() => {
      const driverStartTime = Date.now();
      simIntervalRef.current = setInterval(() => {
        if (!routeRef.current) return;
        const elapsed = Date.now() - driverStartTime;
        const t = Math.min(1, elapsed / driverDuration);
        simProgressRef.current = t;

        const pos = interpolateAlongLine(routeRef.current.coordinates, t);
        setDriverLocation({ latitude: pos.latitude, longitude: pos.longitude });

        const remainingMs = Math.max(0, driverDuration - elapsed);
        setEtaMinutes(Math.max(0, Math.ceil(remainingMs / 60000)));
        setLastUpdated(new Date().toISOString());

        if (t >= 1) {
          if (simIntervalRef.current) {
            clearInterval(simIntervalRef.current);
            simIntervalRef.current = null;
          }
        }
      }, 500); // Update every 500ms
    }, driverStartAt);
    simTimersRef.current.push(driverTimer);
  }, [restaurantLocation, customerLocation, loadRoute]);

  // ── Real WebSocket connection ──────────────────────────────────────────────
  const startRealSocket = useCallback(async () => {
    try {
      const auth = getAuth();
      const token = await auth.currentUser?.getIdToken();

      const socket = io(`${WS_URL}/tracking`, {
        transports: ['websocket'],
        auth: token ? { token } : undefined,
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionAttempts: 5,
      });

      socket.on('connect', () => {
        setIsConnected(true);
        socket.emit('join_order', { orderId });
      });

      socket.on('disconnect', () => setIsConnected(false));
      socket.on('reconnect', () => setIsConnected(true));

      socket.on('order_status', (data: { status: string; etaMinutes?: number }) => {
        const mapped = DB_TO_TRACKING[data.status] ?? (data.status as TrackingStatus);
        setStatus(mapped);
        if (data.etaMinutes !== undefined) setEtaMinutes(data.etaMinutes);
        setLastUpdated(new Date().toISOString());
      });

      socket.on('driver_location', (data: { latitude: number; longitude: number }) => {
        const loc = { latitude: data.latitude, longitude: data.longitude };
        setDriverLocation(loc);
        setLastUpdated(new Date().toISOString());
        // Refresh route when driver moves significantly
        if (routeRef.current === null) {
          loadRoute(loc, customerLocation);
        }
      });

      socket.on('driver_assigned', (data: { driverInfo: DriverInfo; etaMinutes?: number }) => {
        setDriverInfo(data.driverInfo);
        if (data.etaMinutes !== undefined) setEtaMinutes(data.etaMinutes);
        setStatus('DRIVER_ASSIGNED');
        setLastUpdated(new Date().toISOString());
      });

      socketRef.current = socket;
    } catch {
      // Fall back to simulation if socket fails to connect
      startMockSimulation();
    }
  }, [orderId, customerLocation, loadRoute, startMockSimulation]);

  useEffect(() => {
    if (IS_DEV) {
      startMockSimulation();
    } else {
      startRealSocket();
    }

    return () => {
      // Cleanup socket
      if (socketRef.current) {
        socketRef.current.emit('leave_order', { orderId });
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      // Cleanup simulation timers
      simTimersRef.current.forEach(clearTimeout);
      simTimersRef.current = [];
      if (simIntervalRef.current) {
        clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
      }
    };
  }, [orderId]);

  return {
    isConnected,
    status,
    driverLocation,
    driverInfo,
    etaMinutes,
    routeGeometry,
    restaurantLocation,
    customerLocation,
    lastUpdated,
  };
}
