import { HourlyForecast } from "@/core/entities/Weather";
import { IWeatherRepository } from "@/core/repositories/IWeatherRepository";

export class GetHourlyForecast {
  constructor(private readonly repo: IWeatherRepository) {}

  async execute(lat: number, lon: number): Promise<HourlyForecast[]> {
    return this.repo.getHourlyForecast(lat, lon);
  }
}
