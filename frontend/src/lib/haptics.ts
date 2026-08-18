import { Platform } from 'react-native';
import * as ExpoHaptics from 'expo-haptics';

export const ImpactFeedbackStyle = ExpoHaptics.ImpactFeedbackStyle;
export const NotificationFeedbackType = ExpoHaptics.NotificationFeedbackType;
export const SelectionFeedbackStyle = ExpoHaptics.SelectionFeedbackStyle;

export function impactAsync(style: ExpoHaptics.ImpactFeedbackStyle): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  return ExpoHaptics.impactAsync(style);
}

export function notificationAsync(style: ExpoHaptics.NotificationFeedbackType): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  return ExpoHaptics.notificationAsync(style);
}

export function selectionAsync(): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  return ExpoHaptics.selectionAsync();
}
