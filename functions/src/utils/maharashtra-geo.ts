/**
 * Maharashtra Geographic Coordinates and Distance Helper
 * Specialized for rural logistics hubs, talukas, and districts across Maharashtra
 */

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface MaharashtraLocation {
  district: string;
  taluka?: string;
  villageOrCity: string;
  latitude: number;
  longitude: number;
  pinCode?: string;
}

// Preset verified district / taluka coordinates in Maharashtra
export const MAHARASHTRA_DISTRICT_HUBS: Record<string, GeoPoint> = {
  'Pune': { latitude: 18.5204, longitude: 73.8567 },
  'Baramati': { latitude: 18.1517, longitude: 74.5775 },
  'Satara': { latitude: 17.6805, longitude: 74.0183 },
  'Karad': { latitude: 17.2885, longitude: 74.1818 },
  'Kolhapur': { latitude: 16.7050, longitude: 74.2433 },
  'Solapur': { latitude: 17.6599, longitude: 75.9064 },
  'Pandharpur': { latitude: 17.6778, longitude: 75.3268 },
  'Sangli': { latitude: 16.8524, longitude: 74.5815 },
  'Miraj': { latitude: 16.8285, longitude: 74.6469 },
  'Nashik': { latitude: 19.9975, longitude: 73.7898 },
  'Malegaon': { latitude: 20.5539, longitude: 74.5288 },
  'Ahmednagar': { latitude: 19.0952, longitude: 74.7496 },
  'Shirdi': { latitude: 19.7645, longitude: 74.4762 },
  'Aurangabad': { latitude: 19.8762, longitude: 75.3433 },
  'Jalna': { latitude: 19.8410, longitude: 75.8864 },
  'Ratnagiri': { latitude: 16.9902, longitude: 73.3120 },
  'Chiplun': { latitude: 17.5323, longitude: 73.5186 },
  'Sindhudurg': { latitude: 16.1264, longitude: 73.6934 },
  'Raigad': { latitude: 18.5158, longitude: 73.1804 },
  'Nagpur': { latitude: 21.1458, longitude: 79.0882 },
  'Amravati': { latitude: 20.9374, longitude: 77.7796 },
  'Latur': { latitude: 18.4088, longitude: 76.5604 },
  'Nanded': { latitude: 19.1383, longitude: 77.3210 },
  'Yavatmal': { latitude: 20.3888, longitude: 78.1204 }
};

/**
 * Calculates Great-Circle Distance (Haversine formula) in Kilometers between 2 points
 */
export function calculateDistanceKm(from: GeoPoint, to: GeoPoint): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(to.latitude - from.latitude);
  const dLon = toRad(to.longitude - from.longitude);
  
  const lat1 = toRad(from.latitude);
  const lat2 = toRad(to.latitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLon / 2) * Math.sin(dLon / 2) * Math.cos(lat1) * Math.cos(lat2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  // Include 18% rural terrain and winding road winding factor for Maharashtra routes
  return Math.round(distance * 1.18 * 10) / 10;
}

function toRad(degrees: number): number {
  return (degrees * Math.PI) / 180;
}
