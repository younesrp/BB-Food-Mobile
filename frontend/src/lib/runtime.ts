import { Platform } from 'react-native';
import Constants from 'expo-constants';

/** True when running inside the Expo Go client (no custom native modules). */
export const isExpoGo = Constants.appOwnership === 'expo';

/** Mapbox requires a dev build; use fallback in Expo Go and web preview. */
export const supportsNativeMapbox =
  Platform.OS !== 'web' && Constants.appOwnership !== 'expo';
