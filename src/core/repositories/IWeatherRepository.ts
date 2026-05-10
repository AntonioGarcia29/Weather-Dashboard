import { CurrentWeather, Forecast, HourlyForecast } from "@/core/entities/Weather";
import { Location } from "@/core/entities/Location";

export interface IWeatherRepository {
  getCurrentWeather(lat: number, lon: number): Promise<CurrentWeather>;
  getForecast(lat: number, lon: number): Promise<Forecast>;
  getHourlyForecast(lat: number, lon: number): Promise<HourlyForecast[]>;
  searchLocations(query: string): Promise<Location[]>;
}
