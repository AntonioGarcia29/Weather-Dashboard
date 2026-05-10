import { HttpClient } from "@/infrastructure/http/HttpClient";
import { OpenMeteoRepository } from "@/infrastructure/repositories/OpenMeteoRepository";
import { GetCurrentWeather } from "@/core/usecases/GetCurrentWeather";
import { GetForecast } from "@/core/usecases/GetForecast";
import { GetHourlyForecast } from "@/core/usecases/GetHourlyForecast";

const httpClient = new HttpClient();
const weatherRepository = new OpenMeteoRepository(httpClient);

export const getCurrentWeather = new GetCurrentWeather(weatherRepository);
export const getForecast = new GetForecast(weatherRepository);
export const getHourlyForecast = new GetHourlyForecast(weatherRepository);
export { weatherRepository };
