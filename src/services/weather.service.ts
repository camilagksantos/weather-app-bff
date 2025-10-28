import axios, { AxiosError } from 'axios';
import { config } from '../config/env.config';
import logger from '../config/logger.config';
import { cacheService } from './cache.service';
import { WeatherData, WeatherQuery } from '../types/weather.types';

class WeatherService {
  private readonly apiUrl: string;
  private readonly apiKey: string;

  constructor() {
    this.apiUrl = config.weatherApiUrl;
    this.apiKey = config.weatherApiKey;
  }

  async getCurrentWeather(query: WeatherQuery): Promise<{ data: WeatherData; cached: boolean }> {
    const { city, units = 'metric' } = query;
    const cacheKey = `weather:${city.toLowerCase()}:${units}`;

    const cachedData = cacheService.get<WeatherData>(cacheKey);
    if (cachedData) {
      logger.info(`Returning cached weather data for ${city}`);
      return { data: cachedData, cached: true };
    }

    try {
      logger.info(`Fetching weather data for ${city} from OpenWeatherMap API`);

      const response = await axios.get<WeatherData>(`${this.apiUrl}/weather`, {
        params: {
          q: city,
          appid: this.apiKey,
          units,
        },
        timeout: 5000,
      });

      const weatherData = response.data;
      cacheService.set(cacheKey, weatherData);

      logger.info(`Successfully fetched weather data for ${city}`);
      return { data: weatherData, cached: false };
    } catch (error) {
      this.handleApiError(error as AxiosError, city);
      throw error;
    }
  }

  private handleApiError(error: AxiosError, city: string): void {
    if (error.response) {
      const status = error.response.status;
      logger.error(`OpenWeatherMap API error for ${city}:`, {
        status,
        data: error.response.data,
      });

      switch (status) {
        case 404:
          throw new Error(`City "${city}" not found`);
        case 401:
          throw new Error('Invalid API key');
        case 429:
          throw new Error('Rate limit exceeded');
        default:
          throw new Error(`API error: ${status}`);
      }
    } else if (error.request) {
      logger.error(`Network error for ${city}:`, error.message);
      throw new Error('Network error: Unable to reach weather service');
    } else {
      logger.error(`Unexpected error for ${city}:`, error.message);
      throw new Error('Unexpected error occurred');
    }
  }
}

export const weatherService = new WeatherService();
