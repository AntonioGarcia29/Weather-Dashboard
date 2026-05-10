import { CurrentWeather } from "@/core/entities/Weather";
import { IWeatherRepository } from "@/core/repositories/IWeatherRepository";

export class GetCurrentWeather {
  constructor(private readonly repo: IWeatherRepository) {}

  async execute(lat: number, lon: number): Promise<CurrentWeather> {
    return this.repo.getCurrentWeather(lat, lon);
  }
}
