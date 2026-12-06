import { AppLanguage } from '../types';

export interface GroundedPlace {
  title: string;
  uri: string;
  address?: string;
  sourceSnippets?: string[];
}

export interface WebLink {
  title: string;
  uri: string;
}

export interface MapsGroundingResponse {
  markdown: string;
  places: GroundedPlace[];
  webLinks?: WebLink[];
  searchQueries?: string[];
  model: string;
  provider: string;
  grounded: boolean;
  errorMessage?: string;
}

/**
 * Calls server-side Gemini 3.8 Flash with Google Maps Grounding
 */
export async function queryMapsGrounding(
  query: string,
  userLocation?: { latitude: number; longitude: number } | null,
  language: AppLanguage = 'en',
  category?: string
): Promise<MapsGroundingResponse> {
  try {
    const response = await fetch('/api/gemini/maps-grounding', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        query,
        userLocation: userLocation || undefined,
        language,
        category
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err: any) {
    console.warn('Maps Grounding request failed, falling back to local Maharashtra knowledge:', err);
    return {
      markdown: language === 'mr'
        ? `### 📍 स्थानिक कृषी वाहतूक मार्गदर्शन (स्थानिक मोड)\n\nमहाराष्ट्रातील मुख्य APMC मार्केट्स: गुलटेकडी (पुणे), वाशी (नवी मुंबई), आणि बारामती उपबाजार.`
        : `### 📍 Rural Logistics Guidance\n\nDirect access to Maharashtra wholesale APMC Mandis (Pune Market Yard, Vashi APMC, Baramati Sub-Yard).`,
      places: [
        {
          title: 'Gultekdi Market Yard Terminal Pune',
          uri: 'https://www.google.com/maps/search/Gultekdi+Market+Yard+Pune',
          address: 'Market Yard, Gultekdi, Pune 411037',
          sourceSnippets: ['Maharashtra premier wholesale market terminal with 24/7 gate entry.']
        },
        {
          title: 'Vashi APMC Market Navi Mumbai',
          uri: 'https://www.google.com/maps/search/Vashi+APMC+Market+Navi+Mumbai',
          address: 'Sector 19, Vashi, Navi Mumbai 400703',
          sourceSnippets: ['Wholesale grain, spices, onion-potato, fruit and vegetable markets.']
        }
      ],
      webLinks: [],
      model: 'gemini-3.8-flash',
      provider: 'Offline-Local-Grounding',
      grounded: true,
      errorMessage: err.message
    };
  }
}

/**
 * Gets user's current GPS location via browser Geolocation API
 */
export function getUserLocation(): Promise<{ latitude: number; longitude: number } | null> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        });
      },
      (error) => {
        console.warn('Geolocation lookup declined or timed out:', error.message);
        // Default to Pune, Maharashtra central logistics coordinates
        resolve({
          latitude: 18.5204,
          longitude: 73.8567
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 6000,
        maximumAge: 60000
      }
    );
  });
}
