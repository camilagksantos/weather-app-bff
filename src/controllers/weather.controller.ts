import { Request, Response } from 'express';
import { weatherService } from '../services/weather.service';
import { ApiResponse } from '../utils/api-response.util';
import logger from '../config/logger.config';
import { WeatherQuery } from '../types/weather.types';

class WeatherController {
  async getCurrentWeather(req: Request, res: Response): Promise<void> {
    try {
      const { city } = req.query as Partial<WeatherQuery>;

      if (!city) {
        res.status(400).json(
          ApiResponse.error('City parameter is required', 400)
        );
        return;
      }

      logger.info(`Weather request for city: ${city}`);

      const result = await weatherService.getCurrentWeather({
        city: city as string,
      });

      res.json(
        ApiResponse.success(result.data, 'Weather data retrieved successfully', {
          cached: result.cached,
        })
      );
    } catch (error) {
      logger.error('Error in getCurrentWeather controller:', error);

      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch weather data';

      res.status(500).json(
        ApiResponse.error(errorMessage, 500)
      );
    }
  }
}

export const weatherController = new WeatherController();