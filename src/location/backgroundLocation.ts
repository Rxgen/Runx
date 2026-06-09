import { Alert, Linking, Platform } from 'react-native';
import * as Location from 'expo-location';
import { BACKGROUND_LOCATION_TASK } from '../tasks/locationTask';
import {
  resetLocationTracker,
  seedLocationTracker,
} from './processLocation';

const LOCATION_OPTIONS: Location.LocationTaskOptions = {
  accuracy: Location.Accuracy.BestForNavigation,
  timeInterval: 1000,
  distanceInterval: 1,
  deferredUpdatesInterval: 1000,
  deferredUpdatesDistance: 1,
  pausesUpdatesAutomatically: false,
  showsBackgroundLocationIndicator: true,
  foregroundService: {
    notificationTitle: 'RunX — Run in progress',
    notificationBody: 'Tracking your distance. Tap to return to the app.',
    notificationColor: '#5CB85C',
  },
};

export async function requestRunPermissions(): Promise<boolean> {
  const fg = await Location.requestForegroundPermissionsAsync();
  if (fg.status !== 'granted') {
    Alert.alert(
      'Location required',
      'RunX needs location access to measure your run distance.'
    );
    return false;
  }

  const bg = await Location.requestBackgroundPermissionsAsync();
  if (bg.status !== 'granted') {
    Alert.alert(
      'Background tracking recommended',
      Platform.OS === 'android'
        ? 'For accurate tracking when the screen is off or you switch apps, choose "Allow all the time" for Location in RunX settings.'
        : 'Choose "Always Allow" so your run continues in the background.',
      [
        { text: 'Continue anyway', style: 'cancel' },
        {
          text: 'Open Settings',
          onPress: () => Linking.openSettings(),
        },
      ]
    );
  }

  return true;
}

export async function startBackgroundTracking(): Promise<void> {
  const enabled = await Location.hasServicesEnabledAsync();
  if (!enabled) {
    throw new Error('Location services disabled');
  }

  resetLocationTracker();

  const initial = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.BestForNavigation,
  });
  seedLocationTracker(initial);

  const started = await Location.hasStartedLocationUpdatesAsync(
    BACKGROUND_LOCATION_TASK
  );
  if (!started) {
    await Location.startLocationUpdatesAsync(
      BACKGROUND_LOCATION_TASK,
      LOCATION_OPTIONS
    );
  }
}

export async function stopBackgroundTracking(): Promise<void> {
  const started = await Location.hasStartedLocationUpdatesAsync(
    BACKGROUND_LOCATION_TASK
  );
  if (started) {
    await Location.stopLocationUpdatesAsync(BACKGROUND_LOCATION_TASK);
  }
  resetLocationTracker();
}
