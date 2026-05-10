"use client";

import { useQuery } from "@tanstack/react-query";
import type { CurrentWeather, Forecast, HourlyForecast } from "@/core/entities/Weather";
import type { Location } from "@/core/entities/Location";

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export function useCurrentWeather(lat: number | null, lon: number | null) {
  return useQuery<CurrentWeather>({
    queryKey: ["currentWeather", lat, lon],
    queryFn: () => fetchJson(`/api/weather/current?lat=${lat}&lon=${lon}`),
    enabled: lat !== null && lon !== null,
  });
}

export function useForecast(lat: number | null, lon: number | null) {
  return useQuery<Forecast>({
    queryKey: ["forecast", lat, lon],
    queryFn: () => fetchJson(`/api/weather/forecast?lat=${lat}&lon=${lon}`),
    enabled: lat !== null && lon !== null,
  });
}

export function useHourlyForecast(lat: number | null, lon: number | null) {
  return useQuery<HourlyForecast[]>({
    queryKey: ["hourlyForecast", lat, lon],
    queryFn: () => fetchJson(`/api/weather/hourly?lat=${lat}&lon=${lon}`),
    enabled: lat !== null && lon !== null,
  });
}

export function useLocationSearch(query: string) {
  return useQuery<Location[]>({
    queryKey: ["locationSearch", query],
    queryFn: () =>
      fetchJson(`/api/weather/search?q=${encodeURIComponent(query)}`),
    enabled: query.length >= 2,
    placeholderData: (prev) => prev,
  });
}
