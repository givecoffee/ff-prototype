import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { saveLocation, clearSavedLocation, type Coordinates } from '../hooks/useLocation';

interface LocationSettingsProps {
  currentCoords: Coordinates;
  onSave: (coords: Coordinates) => void;
}

export function LocationSettings({ currentCoords, onSave }: LocationSettingsProps) {
  const [lat, setLat] = useState(String(currentCoords.lat));
  const [lon, setLon] = useState(String(currentCoords.lon));
  const [error, setError] = useState<string | null>(null);

  function handleSave() {
    const parsedLat = parseFloat(lat);
    const parsedLon = parseFloat(lon);

    if (isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
      setError('Latitude must be a number between -90 and 90.');
      return;
    }
    if (isNaN(parsedLon) || parsedLon < -180 || parsedLon > 180) {
      setError('Longitude must be a number between -180 and 180.');
      return;
    }

    const coords: Coordinates = { lat: parsedLat, lon: parsedLon };
    saveLocation(coords);
    onSave(coords);
    setError(null);
  }

  function handleUseDevice() {
    clearSavedLocation();
    window.location.reload();
  }

  return (
    <div className="space-y-4 p-1">
      <p className="text-sm text-stone-500">
        Override the automatic location detection with a fixed coordinate pair.
        Changes are saved to your browser and take effect immediately.
      </p>

      <div className="space-y-3">
        <div>
          <label htmlFor="lat-input" className="block text-sm font-medium text-stone-700 mb-1">
            Latitude
          </label>
          <input
            id="lat-input"
            type="number"
            step="0.0001"
            min="-90"
            max="90"
            value={lat}
            onChange={e => setLat(e.target.value)}
            className="w-full rounded border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
            aria-describedby={error ? 'location-error' : undefined}
          />
        </div>

        <div>
          <label htmlFor="lon-input" className="block text-sm font-medium text-stone-700 mb-1">
            Longitude
          </label>
          <input
            id="lon-input"
            type="number"
            step="0.0001"
            min="-180"
            max="180"
            value={lon}
            onChange={e => setLon(e.target.value)}
            className="w-full rounded border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          />
        </div>
      </div>

      {error && (
        <p id="location-error" role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="flex gap-2 pt-2">
        <button
          onClick={handleSave}
          className="flex-1 rounded bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
        >
          Save location
        </button>
        <button
          onClick={handleUseDevice}
          className="flex-1 rounded border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
        >
          Use device GPS
        </button>
      </div>
    </div>
  );
}
