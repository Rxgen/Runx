import * as TaskManager from 'expo-task-manager';
import * as Location from 'expo-location';
import { processLocationBatch } from '../location/processLocation';

export const BACKGROUND_LOCATION_TASK = 'runx-background-location';

TaskManager.defineTask(BACKGROUND_LOCATION_TASK, async ({ data, error }) => {
  if (error) {
    console.warn('RunX background location error:', error);
    return;
  }

  const locations = (data as { locations?: Location.LocationObject[] })?.locations;
  if (locations?.length) {
    processLocationBatch(locations);
  }
});
