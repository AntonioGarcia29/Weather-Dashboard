"use client";

import { useState, useEffect } from "react";
import type { Location } from "@/core/entities/Location";
import SearchBar from "./SearchBar";
import CurrentWeatherCard from "./CurrentWeather";
import ForecastChart from "./ForecastChart";
import HourlyChart from "./HourlyChart";
import AnimatedBackground from "./AnimatedBackground";
import { useCurrentWeather, useForecast, useHourlyForecast } from "@/app/hooks/useWeather";

export default function WeatherDashboard() {
  const [location, setLocation] = useState<{
    lat: number;
    lon: number;
    name: string;
  } | null>(null);

  const hour = new Date().getHours();
  const isNight = hour >= 20 || hour < 6;

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            name: "Your Location",
          });
        },
        () => {
          // Permission denied — user can search manually
        }
      );
    }
  }, []);

  function handleSelect(loc: Location) {
    setLocation({
      lat: loc.latitude,
      lon: loc.longitude,
      name: loc.name || "Your Location",
    });
  }

  const { data: currentWeather, isLoading: loadingCurrent } =
    useCurrentWeather(location?.lat ?? null, location?.lon ?? null);
  const { data: forecast, isLoading: loadingForecast } = useForecast(
    location?.lat ?? null,
    location?.lon ?? null
  );
  const { data: hourly, isLoading: loadingHourly } = useHourlyForecast(
    location?.lat ?? null,
    location?.lon ?? null
  );

  const isLoading = loadingCurrent || loadingForecast || loadingHourly;

  return (
    <div className="relative min-h-screen p-4 md:p-8">
      {currentWeather && (
        <AnimatedBackground weatherCode={currentWeather.weatherCode} isNight={isNight} />
      )}
      {!currentWeather && (
        <div
          className={`fixed inset-0 -z-10 bg-gradient-to-br ${
            isNight
              ? "from-indigo-950 via-blue-900 to-slate-800"
              : "from-blue-50 to-sky-100"
          }`}
        />
      )}
      <div className="mx-auto max-w-4xl space-y-6">
        <h1
          className={`text-3xl font-bold ${isNight ? "text-gray-100" : "text-gray-800"}`}
          style={{
            textShadow: isNight
              ? "0 1px 3px rgba(0,0,0,0.5)"
              : "0 1px 3px rgba(255,255,255,0.6)",
          }}
        >
          Weather Dashboard
        </h1>
        <SearchBar onSelect={handleSelect} isNight={isNight} />

        {isLoading && (
          <div className={`py-12 text-center ${isNight ? "text-gray-300" : "text-gray-600"}`}>
            Loading...
          </div>
        )}

        {!isLoading && currentWeather && (
          <CurrentWeatherCard
            data={currentWeather}
            locationName={location?.name ?? ""}
            isNight={isNight}
          />
        )}

        {!isLoading && hourly && <HourlyChart data={hourly} isNight={isNight} />}

        {!isLoading && forecast && <ForecastChart data={forecast} isNight={isNight} />}

        {!location && !isLoading && (
          <div className={`py-12 text-center ${isNight ? "text-gray-400" : "text-gray-500"}`}>
            Search for a city or allow location access to get started.
          </div>
        )}
      </div>
    </div>
  );
}
