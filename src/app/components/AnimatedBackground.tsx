"use client";

import { useMemo } from "react";

interface AnimatedBackgroundProps {
  weatherCode: number;
  isNight: boolean;
}

type WeatherType = "clear" | "cloudy" | "fog" | "rain" | "snow" | "thunderstorm";

function weatherCodeToType(code: number): WeatherType {
  if (code <= 1) return "clear";
  if (code <= 3) return "cloudy";
  if (code <= 48) return "fog";
  if (code <= 55 || (code >= 61 && code <= 65) || (code >= 80 && code <= 82))
    return "rain";
  if ((code >= 71 && code <= 77) || (code >= 85 && code <= 86)) return "snow";
  return "thunderstorm";
}

const dayGradients: Record<WeatherType, string> = {
  clear: "from-sky-400 via-blue-300 to-yellow-100",
  cloudy: "from-gray-400 via-slate-300 to-gray-200",
  fog: "from-gray-300 via-gray-200 to-gray-100",
  rain: "from-gray-700 via-slate-600 to-gray-500",
  snow: "from-slate-200 via-gray-100 to-white",
  thunderstorm: "from-gray-900 via-slate-800 to-gray-700",
};

const nightGradients: Record<WeatherType, string> = {
  clear: "from-indigo-950 via-blue-900 to-slate-800",
  cloudy: "from-slate-900 via-gray-800 to-slate-700",
  fog: "from-gray-800 via-slate-700 to-gray-600",
  rain: "from-gray-950 via-slate-900 to-gray-800",
  snow: "from-slate-800 via-gray-700 to-slate-600",
  thunderstorm: "from-gray-950 via-slate-950 to-gray-900",
};

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
  return x - Math.floor(x);
}

export default function AnimatedBackground({
  weatherCode,
  isNight,
}: AnimatedBackgroundProps) {
  const type = weatherCodeToType(weatherCode);
  const gradients = isNight ? nightGradients : dayGradients;

  return (
    <div
      className={`fixed inset-0 -z-10 bg-gradient-to-br ${gradients[type]} transition-all duration-1000`}
    >
      {type === "clear" && !isNight && <SunRays />}
      {type === "clear" && isNight && <Stars />}
      {type === "cloudy" && <Clouds />}
      {type === "fog" && <Fog />}
      {type === "rain" && <Rain />}
      {type === "snow" && <Snow />}
      {type === "thunderstorm" && (
        <>
          <Rain />
          <Lightning />
        </>
      )}
    </div>
  );
}

function SunRays() {
  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      <div className="sun-ray sun-ray-1" />
      <div className="sun-ray sun-ray-2" />
      <div className="sun-ray sun-ray-3" />
    </div>
  );
}

function Stars() {
  const stars = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        left: `${seededRandom(i + 900) * 100}%`,
        top: `${seededRandom(i + 1000) * 60}%`,
        animationDelay: `${seededRandom(i + 1100) * 3}s`,
        width: `${2 + seededRandom(i + 1200) * 3}px`,
        height: `${2 + seededRandom(i + 1200) * 3}px`,
      })),
    []
  );

  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((style, i) => (
        <div key={i} className="star" style={style} />
      ))}
    </div>
  );
}

function Clouds() {
  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={`cloud cloud-${i + 1}`} />
      ))}
    </div>
  );
}

function Fog() {
  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      <div className="fog-layer fog-layer-1" />
      <div className="fog-layer fog-layer-2" />
      <div className="fog-layer fog-layer-3" />
    </div>
  );
}

function Rain() {
  const drops = useMemo(
    () =>
      Array.from({ length: 20 }).map((_, i) => ({
        left: `${(i / 20) * 100 + seededRandom(i + 100) * 5}%`,
        animationDelay: `${seededRandom(i + 200) * 1.5}s`,
        animationDuration: `${0.6 + seededRandom(i + 300) * 0.4}s`,
      })),
    []
  );

  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      {drops.map((style, i) => (
        <div key={i} className="raindrop" style={style} />
      ))}
    </div>
  );
}

function Snow() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 25 }).map((_, i) => ({
        left: `${(i / 25) * 100 + seededRandom(i + 400) * 4}%`,
        animationDelay: `${seededRandom(i + 500) * 5}s`,
        animationDuration: `${3 + seededRandom(i + 600) * 4}s`,
        opacity: 0.4 + seededRandom(i + 700) * 0.6,
        fontSize: `${6 + seededRandom(i + 800) * 8}px`,
      })),
    []
  );

  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map((style, i) => (
        <div key={i} className="snowflake" style={style} />
      ))}
    </div>
  );
}

function Lightning() {
  return (
    <div className="weather-animation absolute inset-0 overflow-hidden pointer-events-none">
      <div className="lightning" />
    </div>
  );
}
