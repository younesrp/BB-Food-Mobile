import { TrackingMapFallback } from './TrackingMapFallback';
import type { TrackingMapProps } from './TrackingMap.types';

export type { TrackingMapProps } from './TrackingMap.types';

export function TrackingMap(props: TrackingMapProps) {
  return (
    <TrackingMapFallback
      restaurantLocation={props.restaurantLocation}
      customerLocation={props.customerLocation}
      driverLocation={props.driverLocation}
      showDriver={props.showDriver}
      isDelivered={props.isDelivered}
      statusLabel={props.statusLabel}
    />
  );
}
