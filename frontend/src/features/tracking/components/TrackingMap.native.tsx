import { supportsNativeMapbox } from '@/lib/runtime';
import { TrackingMapFallback } from './TrackingMapFallback';
import type { TrackingMapProps } from './TrackingMap.types';

export type { TrackingMapProps } from './TrackingMap.types';

export function TrackingMap(props: TrackingMapProps) {
  if (!supportsNativeMapbox) {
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

  const { TrackingMapMapbox } = require('./TrackingMapMapbox') as typeof import('./TrackingMapMapbox');
  return <TrackingMapMapbox {...props} />;
}
