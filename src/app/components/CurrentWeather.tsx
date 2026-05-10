"use client";

import type { CurrentWeather } from "@/core/entities/Weather";
import {
  weatherCodeToEmoji,
  degreesToCompass,
  uvIndexToSeverity,
} from "@/core/entities/Weather";

interface CurrentWeatherProps {
  data: CurrentWeather;
  locationName: string;
  isNight: boolean;
}

export default function CurrentWeatherCard({
  data,
  locationName,
  isNight,
}: CurrentWeatherProps) {
  const uv = uvIndexToSeverity(data.uvIndex);
  const compass = degreesToCompass(data.windDirection);

  const cardBg = isNight ? "bg-gray-800/90" : "bg-white/90";
  const statBg = isNight ? "bg-gray-700/60" : "bg-blue-50";
  const textPrimary = isNight ? "text-gray-100" : "text-gray-800";
  const textSecondary = isNight ? "text-gray-300" : "text-gray-500";
  const textTertiary = isNight ? "text-gray-400" : "text-gray-600";

  return (
    <div className={`rounded-xl ${cardBg} p-6 shadow-lg backdrop-blur-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <h2 className={`text-lg font-medium ${textSecondary}`}>{locationName}</h2>
          <p className={`mt-1 text-5xl font-bold ${textPrimary}`}>
            {Math.round(data.temperature)}°C
          </p>
          <p className={`mt-2 text-lg ${textTertiary}`}>
            {data.weatherDescription}
          </p>
        </div>
        <span className="text-6xl">
          {weatherCodeToEmoji(data.weatherCode)}
        </span>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        <div className={`rounded-lg ${statBg} p-3`}>
          <p className={`text-sm ${textSecondary}`}>Humidity</p>
          <p className={`text-xl font-semibold ${textPrimary}`}>{data.humidity}%</p>
        </div>
        <div className={`rounded-lg ${statBg} p-3`}>
          <p className={`text-sm ${textSecondary}`}>Wind</p>
          <p className={`text-xl font-semibold ${textPrimary}`}>
            {data.windSpeed} km/h
          </p>
          <p className={`mt-0.5 flex items-center gap-1 text-sm ${textSecondary}`}>
            <span
              className="inline-block text-base"
              style={{
                transform: `rotate(${data.windDirection + 180}deg)`,
              }}
            >
              ↑
            </span>
            {compass} ({data.windDirection}°)
          </p>
        </div>
        <div className={`rounded-lg ${statBg} p-3`}>
          <p className={`text-sm ${textSecondary}`}>Pressure</p>
          <p className={`text-xl font-semibold ${textPrimary}`}>
            {data.pressure} hPa
          </p>
        </div>
        <div className={`rounded-lg ${statBg} p-3`}>
          <p className={`text-sm ${textSecondary}`}>UV Index</p>
          <p className={`text-xl font-semibold ${textPrimary}`}>
            {Math.round(data.uvIndex * 10) / 10}
          </p>
          <p
            className="mt-0.5 text-sm font-medium"
            style={{ color: uv.color }}
          >
            {uv.label}
          </p>
        </div>
      </div>
    </div>
  );
}
