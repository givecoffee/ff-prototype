import { useState, useEffect } from 'react';
import type { Coordinates } from './useLocation';
import type { FrostState } from '../types/frost';
import { resolveFrostState } from '../data/frostStateConfig';

export interface WeatherData {
  currentTempF: number;
  frostState: FrostState;
  hourly: HourlySlot[];
  fetchedAt: Date;
}

export interface HourlySlot {
  timeISO: string;
  tempF: number;
  frostState: FrostState;
}

interface OpenMeteoResponse {
  current_weather: { temperature: number };
  hourly: { time: string[]; temperature_2m: number[] };
}

function celsiusToFahrenheit(c: number): number {
  return Math.round(c * 9 / 5 + 32);
}

const USE_MOCKS = import.meta.env.DEV;

async function fetchWeather(coords: Coordinates): Promise<OpenMeteoResponse> {
  if (USE_MOCKS) {
    const { mockWeatherResponse } = await import('../api/openFarmMocks');
    return mockWeatherResponse(coords);
  }
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${coords.lat}&longitude=${coords.lon}` +
    `&current_weather=true` +
    `&hourly=temperature_2m&temperature_unit=celsius&timezone=auto&forecast_days=2`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Open-Meteo error: ${res.status}`);
  return res.json() as Promise<OpenMeteoResponse>;
}

export function useWeather(coords: Coordinates) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchWeather(coords)
      .then(raw => {
        if (cancelled) return;
        const currentTempF = celsiusToFahrenheit(raw.current_weather.temperature);
        const hourly: HourlySlot[] = raw.hourly.time.slice(0, 24).map((t, i) => {
          const tempF = celsiusToFahrenheit(raw.hourly.temperature_2m[i]);
          return { timeISO: t, tempF, frostState: resolveFrostState(tempF) };
        });
        setData({
          currentTempF,
          frostState: resolveFrostState(currentTempF),
          hourly,
          fetchedAt: new Date(),
        });
      })
      .catch(err => {
        if (cancelled) return;
        setError((err as Error).message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [coords.lat, coords.lon]);

  return { data, loading, error };
}
