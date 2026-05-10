import { Forecast } from "@/core/entities/Weather";
import { IWeatherRepository } from "@/core/repositories/IWeatherRepository";

export class GetForecast {
  constructor(private readonly repo: IWeatherRepository) {}

  async execute(lat: number, lon: number): Promise<Forecast> {
    return this.repo.getForecast(lat, lon);
  }
}
