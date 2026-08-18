import { View, Text } from 'react-native';
import MapboxGL from '@rnmapbox/maps';
import { COLORS } from '@/theme';
import type { GeoCoordinate, RouteGeometry, TrackingStatus } from '@/features/tracking/types';

MapboxGL.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN ?? '');

const MAP_STYLE = 'mapbox://styles/mapbox/dark-v11';

interface TrackingMapMapboxProps {
  mapCenter: [number, number];
  mapZoom: number;
  routeGeometry: RouteGeometry | null;
  driverLocation: GeoCoordinate | null;
  restaurantLocation: GeoCoordinate;
  customerLocation: GeoCoordinate;
  showDriver: boolean;
  isDelivered: boolean;
  status: TrackingStatus;
}

function DriverMarker({ heading = 0 }: { heading?: number }) {
  return (
    <View style={{
      width: 44, height: 44, borderRadius: 22,
      backgroundColor: '#E8341C',
      borderWidth: 3, borderColor: '#fff',
      alignItems: 'center', justifyContent: 'center',
      shadowColor: '#E8341C', shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.6, shadowRadius: 8, elevation: 8,
      transform: [{ rotate: `${heading}deg` }],
    }}>
      <Text style={{ fontSize: 20 }}>🛵</Text>
    </View>
  );
}

function DestinationMarker() {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{
        width: 32, height: 32, borderRadius: 10,
        backgroundColor: COLORS.brandGreen,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 2, borderColor: '#fff',
      }}>
        <Text style={{ fontSize: 16 }}>🏠</Text>
      </View>
    </View>
  );
}

function RestaurantMarker() {
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{
        width: 32, height: 32, borderRadius: 10,
        backgroundColor: COLORS.brandOrange,
        alignItems: 'center', justifyContent: 'center',
        borderWidth: 2, borderColor: '#fff',
      }}>
        <Text style={{ fontSize: 16 }}>🍔</Text>
      </View>
    </View>
  );
}

export function TrackingMapMapbox({
  mapCenter,
  mapZoom,
  routeGeometry,
  driverLocation,
  restaurantLocation,
  customerLocation,
  showDriver,
  isDelivered,
  status,
}: TrackingMapMapboxProps) {
  const routeFeature = routeGeometry
    ? { type: 'Feature' as const, geometry: routeGeometry, properties: {} }
    : null;

  return (
    <MapboxGL.MapView
      style={{ flex: 1, position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      styleURL={MAP_STYLE}
      logoEnabled={false}
      attributionEnabled={false}
      compassEnabled={false}
      scaleBarEnabled={false}
    >
      <MapboxGL.Camera
        centerCoordinate={mapCenter}
        zoomLevel={mapZoom}
        animationDuration={800}
        animationMode="flyTo"
      />

      {routeFeature && (
        <MapboxGL.ShapeSource id="routeSource" shape={routeFeature}>
          <MapboxGL.LineLayer
            id="routeGlow"
            style={{
              lineColor: 'rgba(232,52,28,0.25)',
              lineWidth: 10,
              lineCap: 'round',
              lineJoin: 'round',
            }}
            layerIndex={1}
          />
          <MapboxGL.LineLayer
            id="routeLine"
            style={{
              lineColor: '#E8341C',
              lineWidth: 4,
              lineCap: 'round',
              lineJoin: 'round',
            }}
            layerIndex={2}
          />
        </MapboxGL.ShapeSource>
      )}

      {driverLocation && showDriver && !isDelivered && (
        <MapboxGL.PointAnnotation
          id="driverMarker"
          coordinate={[driverLocation.longitude, driverLocation.latitude]}
        >
          <DriverMarker />
        </MapboxGL.PointAnnotation>
      )}

      {(status === 'DRIVER_ASSIGNED' || status === 'ORDER_CONFIRMED' || status === 'PREPARING' || status === 'READY') && (
        <MapboxGL.PointAnnotation
          id="restaurantMarker"
          coordinate={[restaurantLocation.longitude, restaurantLocation.latitude]}
        >
          <RestaurantMarker />
        </MapboxGL.PointAnnotation>
      )}

      <MapboxGL.PointAnnotation
        id="destinationMarker"
        coordinate={[customerLocation.longitude, customerLocation.latitude]}
      >
        <DestinationMarker />
      </MapboxGL.PointAnnotation>
    </MapboxGL.MapView>
  );
}
