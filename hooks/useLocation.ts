import { useState, useEffect } from 'react';

export type LocationPermission = 'pending' | 'granted' | 'denied' | 'unsupported';

export interface Coordinates {
  lat: number;
  lon: number;
}

export interface LocationState {
  coords: Coordinates;
  permission: LocationPermission;
  isLoading: boolean;
  error: string | null;
}

const FALLBACK_COORDS: Coordinates = { lat: 47.48, lon: -122.21 };
const STORAGE_KEY = 'firstfrost_location';

function getSavedCoords(): Coordinates | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.lat === 'number' && typeof parsed.lon === 'number') {
      return parsed as Coordinates;
    }
  } catch {
    // malformed storage — ignore
  }
  return null;
}

export function useLocation(): LocationState {
  const saved = getSavedCoords();

  const [state, setState] = useState<LocationState>({
    coords: saved ?? FALLBACK_COORDS,
    permission: 'pending',
    isLoading: !saved,
    error: null,
  });

  useEffect(() => {
    if (saved) {
      setState(s => ({ ...s, permission: 'granted', isLoading: false }));
      return;
    }

    if (!navigator.geolocation) {
      setState(s => ({
        ...s,
        permission: 'unsupported',
        isLoading: false,
        error: 'Geolocation is not supported by this browser.',
      }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      position => {
        setState({
          coords: {
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          },
          permission: 'granted',
          isLoading: false,
          error: null,
        });
      },
      () => {
        setState({
          coords: FALLBACK_COORDS,
          permission: 'denied',
          isLoading: false,
          error: 'Location access denied. Using default location.',
        });
      },
      { timeout: 8000, maximumAge: 300_000 }
    );
  }, []);

  return state;
}

export function saveLocation(coords: Coordinates): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(coords));
}

export function clearSavedLocation(): void {
  localStorage.removeItem(STORAGE_KEY);
}
