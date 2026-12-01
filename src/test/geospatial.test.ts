import { describe, it, expect } from 'vitest';

function isValidWGS84(lat: number, lon: number): boolean {
  return typeof lat === 'number' && typeof lon === 'number' &&
         !isNaN(lat) && !isNaN(lon) &&
         lat >= -90 && lat <= 90 &&
         lon >= -180 && lon <= 180;
}

describe('Geospatial & Coordinate Validation Tests', () => {
  it('validates correct WGS84 coordinates', () => {
    expect(isValidWGS84(13.0827, 80.2707)).toBe(true);
    expect(isValidWGS84(30.7268, 78.4354)).toBe(true);
  });

  it('rejects out of bounds coordinates', () => {
    expect(isValidWGS84(95.0, 80.2707)).toBe(false);
    expect(isValidWGS84(13.0827, 190.0)).toBe(false);
    expect(isValidWGS84(NaN, 80.2707)).toBe(false);
  });

  it('validates GeoJSON FeatureCollection structure', () => {
    const geojson = {
      type: 'FeatureCollection',
      features: [
        {
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [80.2707, 13.0827] // GeoJSON expects [lon, lat]
          },
          properties: {
            id: 'obj-1',
            class: 'Building',
            damageLevel: 'Severe'
          }
        }
      ]
    };

    expect(geojson.type).toBe('FeatureCollection');
    expect(Array.isArray(geojson.features)).toBe(true);
    expect(geojson.features[0].geometry.coordinates.length).toBe(2);
    // Longitude first in GeoJSON
    expect(geojson.features[0].geometry.coordinates[0]).toBe(80.2707);
    expect(geojson.features[0].geometry.coordinates[1]).toBe(13.0827);
  });
});
