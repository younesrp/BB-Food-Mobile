import type { RouteGeometry } from '../types';

const MAPBOX_TOKEN = process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? '';

export interface DirectionsResult {
  geometry: RouteGeometry;
  durationSeconds: number;
  distanceMeters: number;
}

/**
 * Fetch a driving route from the Mapbox Directions API.
 * Returns the route GeoJSON geometry + duration/distance.
 * Falls back to a straight line on error.
 */
export async function fetchRoute(
  origin: { latitude: number; longitude: number },
  destination: { latitude: number; longitude: number },
): Promise<DirectionsResult> {
  try {
    const url = [
      'https://api.mapbox.com/directions/v5/mapbox/driving-traffic',
      `/${origin.longitude},${origin.latitude};${destination.longitude},${destination.latitude}`,
      '?geometries=geojson&steps=false&overview=full',
      `&access_token=${MAPBOX_TOKEN}`,
    ].join('');

    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) throw new Error(`Mapbox API ${res.status}`);

    const json = await res.json();
    const route = json.routes?.[0];
    if (!route) throw new Error('No route returned');

    return {
      geometry: route.geometry as RouteGeometry,
      durationSeconds: Math.round(route.duration),
      distanceMeters: Math.round(route.distance),
    };
  } catch {
    // Fallback: straight-line geometry
    return {
      geometry: {
        type: 'LineString',
        coordinates: [
          [origin.longitude, origin.latitude],
          [destination.longitude, destination.latitude],
        ],
      },
      durationSeconds: 0,
      distanceMeters: 0,
    };
  }
}

/** Haversine distance between two coordinates in km */
export function haversineKm(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const R = 6371;
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const a2 =
    sinLat * sinLat +
    Math.cos((a.latitude * Math.PI) / 180) *
      Math.cos((b.latitude * Math.PI) / 180) *
      sinLon * sinLon;
  return R * 2 * Math.atan2(Math.sqrt(a2), Math.sqrt(1 - a2));
}

/**
 * Interpolate a position along a GeoJSON LineString at fraction t ∈ [0, 1].
 * Used for smooth driver animation during simulation.
 */
export function interpolateAlongLine(
  coords: [number, number][],
  t: number,
): { longitude: number; latitude: number; heading: number } {
  if (coords.length < 2) {
    const [lng, lat] = coords[0];
    return { longitude: lng, latitude: lat, heading: 0 };
  }

  // Compute cumulative segment lengths
  const lengths: number[] = [0];
  for (let i = 1; i < coords.length; i++) {
    const [lng1, lat1] = coords[i - 1];
    const [lng2, lat2] = coords[i];
    const d = haversineKm({ latitude: lat1, longitude: lng1 }, { latitude: lat2, longitude: lng2 });
    lengths.push(lengths[i - 1] + d);
  }
  const totalLength = lengths[lengths.length - 1];
  const target = Math.min(1, Math.max(0, t)) * totalLength;

  for (let i = 1; i < coords.length; i++) {
    if (lengths[i] >= target || i === coords.length - 1) {
      const segStart = lengths[i - 1];
      const segEnd = lengths[i];
      const segLen = segEnd - segStart;
      const segT = segLen === 0 ? 0 : (target - segStart) / segLen;
      const [lng1, lat1] = coords[i - 1];
      const [lng2, lat2] = coords[i];
      const longitude = lng1 + (lng2 - lng1) * segT;
      const latitude = lat1 + (lat2 - lat1) * segT;
      // Bearing in degrees
      const dLng = lng2 - lng1;
      const dLat = lat2 - lat1;
      const heading = (Math.atan2(dLng, dLat) * 180) / Math.PI;
      return { longitude, latitude, heading };
    }
  }

  const [lng, lat] = coords[coords.length - 1];
  return { longitude: lng, latitude: lat, heading: 0 };
}
