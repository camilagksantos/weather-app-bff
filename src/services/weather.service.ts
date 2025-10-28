import axios, { AxiosError } from 'axios';
import { config } from '../config/env.config';
import logger from '../config/logger.config';
import { cacheService } from './cache.service';
import { WeatherData, WeatherQuery } from '../types/weather.types';

class WeatherService {
  private readonly javaBackendUrl: string;

  constructor() {
    this.javaBackendUrl = config.javaBackendUrl;
  }

  async getCurrentWeather(query: WeatherQuery): Promise<{ data: WeatherData; cached: boolean }> {
    const { city } = query;
    const cacheKey = `weather:${city.toLowerCase()}`;

    const cachedData = cacheService.get<WeatherData>(cacheKey);
    if (cachedData) {
      logger.info(`Returning cached weather data for ${city}`);
      return { data: cachedData, cached: true };
    }

    try {
      logger.info(`Fetching weather data for ${city} from Java Backend`);

      const response = await axios.get<{ data: WeatherData }>(
        `${this.javaBackendUrl}/weather`,
        {
          params: {
            city,
          },
          timeout: 5000,
        }
      );

      const weatherData = response.data.data;
      cacheService.set(cacheKey, weatherData);

      logger.info(`Successfully fetched weather data for ${city} from Java Backend`);
      return { data: weatherData, cached: false };
    } catch (error) {
      this.handleApiError(error as AxiosError, city);
      throw error;
    }
  }

  private handleApiError(error: AxiosError, city: string): void {
    if (error.response) {
      const status = error.response.status;
      logger.error(`Java Backend error for ${city}:`, {
        status,
        data: error.response.data,
      });

      switch (status) {
        case 404:
          throw new Error(`City "${city}" not found`);
        case 400:
          throw new Error('Bad request to Java Backend');
        case 500:
          throw new Error('Java Backend internal error');
        default:
          throw new Error(`Java Backend error: ${status}`);
      }
    } else if (error.request) {
      logger.error(`Network error connecting to Java Backend for ${city}:`, error.message);
      throw new Error('Unable to reach Java Backend');
    } else {
      logger.error(`Unexpected error for ${city}:`, error.message);
      throw new Error('Unexpected error occurred');
    }
  }
}

export const weatherService = new WeatherService();