import { useEffect, useRef, useCallback } from 'react';
import * as Location from 'expo-location';
import { useDriverStore } from '@/store/driver.store';
import { DriverService } from '../services/driver.service';

const LOCATION_INTERVAL_MS = 10_000; // Send location every 10 seconds
const LOCATION_OPTIONS: Location.LocationOptions = {
  accuracy: Location.Accuracy.High,
  timeInterval: LOCATION_INTERVAL_MS,
  distanceInterval: 20, // meters
};

export function useDriverLocation() {
  const { isOnline, setCurrentLocation, setIsTracking, activeOrder } = useDriverStore();
  const watchRef = useRef<Location.LocationSubscription | null>(null);
  const sendIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastLocationRef = useRef<{ latitude: number; longitude: number } | null>(null);

  const stopTracking = useCallback(() => {
    watchRef.current?.remove();
    watchRef.current = null;
    if (sendIntervalRef.current) {
      clearInterval(sendIntervalRef.current);
      sendIntervalRef.current = null;
    }
    setIsTracking(false);
  }, [setIsTracking]);

  const startTracking = useCallback(async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') return;

    // Get immediate position
    const current = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    const loc = {
      latitude: current.coords.latitude,
      longitude: current.coords.longitude,
    };
    setCurrentLocation(loc);
    lastLocationRef.current = loc;
    DriverService.sendLocationUpdate(loc);

    // Watch for location changes
    watchRef.current = await Location.watchPositionAsync(
      LOCATION_OPTIONS,
      (position) => {
        const updated = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setCurrentLocation(updated);
        lastLocationRef.current = updated;
      },
    );

    // Send location to backend on interval
    sendIntervalRef.current = setInterval(() => {
      if (lastLocationRef.current) {
        DriverService.sendLocationUpdate(lastLocationRef.current);
      }
    }, LOCATION_INTERVAL_MS);

    setIsTracking(true);
  }, [setCurrentLocation, setIsTracking]);

  useEffect(() => {
    if (isOnline) {
      startTracking();
    } else {
      stopTracking();
    }
    return () => {
      stopTracking();
    };
  }, [isOnline, startTracking, stopTracking]);

  return { startTracking, stopTracking };
}
