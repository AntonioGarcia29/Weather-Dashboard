import { IWeatherRepository } from "@/core/repositories/IWeatherRepository";
import {
  CurrentWeather,
  Forecast,
  HourlyForecast,
  weatherCodeToDescription,
} from "@/core/entities/Weather";
import { Location } from "@/core/entities/Location";
import { HttpClient } from "@/infrastructure/http/HttpClient";

interface OpenMeteoCurrentResponse {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    surface_pressure: number;
    uv_index: number;
    weather_code: number;
  };
}

interface OpenMeteoDailyResponse {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  };
}

interface OpenMeteoHourlyResponse {
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
}

interface OpenMeteoGeocodingResponse {
  results?: Array<{
    id: number;
    name: string;
    country: string;
    country_code: string;
    latitude: number;
    longitude: number;
    admin1?: string;
  }>;
}

const BASE = "https://api.open-meteo.com/v1/forecast";
const GEO_BASE = "https://geocoding-api.open-meteo.com/v1/search";

export class OpenMeteoRepository implements IWeatherRepository {
  constructor(private readonly http: HttpClient) {}

  async getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather> {
    const url = `${BASE}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,surface_pressure,uv_index,weather_code`;
    const data = await this.http.get<OpenMeteoCurrentResponse>(url);
    const c = data.current;
    return {
      temperature: c.temperature_2m,
      humidity: c.relative_humidity_2m,
      windSpeed: c.wind_speed_10m,
      windDirection: c.wind_direction_10m,
      pressure: Math.round(c.surface_pressure),
      uvIndex: c.uv_index,
      weatherCode: c.weather_code,
      weatherDescription: weatherCodeToDescription(c.weather_code),
      time: c.time,
    };
  }

  async getForecast(lat: number, lon: number): Promise<Forecast> {
    const url = `${BASE}?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`;
    const data = await this.http.get<OpenMeteoDailyResponse>(url);
    const d = data.daily;
    return d.time.map((date, i) => ({
      date,
      temperatureMax: d.temperature_2m_max[i],
      temperatureMin: d.temperature_2m_min[i],
      weatherCode: d.weather_code[i],
      weatherDescription: weatherCodeToDescription(d.weather_code[i]),
    }));
  }

  async getHourlyForecast(lat: number, lon: number): Promise<HourlyForecast[]> {
    const url = `${BASE}?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weather_code&forecast_days=1&timezone=auto`;
    const data = await this.http.get<OpenMeteoHourlyResponse>(url);
    const h = data.hourly;
    return h.time.map((time, i) => ({
      hour: new Date(time).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      temperature: h.temperature_2m[i],
      weatherCode: h.weather_code[i],
    }));
  }

  async searchLocations(query: string): Promise<Location[]> {
    const url = `${GEO_BASE}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`;
    const data = await this.http.get<OpenMeteoGeocodingResponse>(url);
    return (data.results ?? []).map((r) => ({
      id: r.id,
      name: r.name,
      country: r.country,
      countryCode: r.country_code,
      latitude: r.latitude,
      longitude: r.longitude,
      admin1: r.admin1,
    }));
  }
}
