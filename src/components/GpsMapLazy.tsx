import { lazy } from 'react';

/**
 * Lazy-loaded wrappers for GpsMap and WorldLandDefinition.
 * Isolates ~1MB of generated geo data (cities + world map paths)
 * into a separate chunk, loaded only when a photo with GPS coordinates
 * is first encountered.
 */
export const GpsMap = lazy(() =>
  import('./GpsMap').then((m) => ({ default: m.GpsMap })),
);

export const WorldLandDefinition = lazy(() =>
  import('./GpsMap').then((m) => ({ default: m.WorldLandDefinition })),
);
