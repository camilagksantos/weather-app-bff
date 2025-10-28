import { Request, Response, NextFunction } from 'express';
import { weatherService } from '../services/weather.service';
import { WeatherQuery } from '../types/weather.types';
import logger from '../config/logger.config';
import { ApiResponse } from '../utils/api-response.util';

export class WeatherController {
  async getCurrentWeather(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { city, units } = req.query as Partial<WeatherQuery>;

      if (!city) {
        res.status(400).json(
          ApiResponse.error('City parameter is required', 400)
        );
        return;
      }

      logger.info(`Weather request received for city: ${city}`);

      const { data, cached } = await weatherService.getCurrentWeather({
        city,
        units: units || 'metric',
      });

      // Retornar apenas os dados, sem wrapper
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async healthCheck(req: Request, res: Response): Promise<void> {
    res.status(200).json(
      ApiResponse.success(
        {
          status: 'healthy',
          timestamp: new Date().toISOString(),
          uptime: process.uptime(),
        },
        'Service is healthy'
      )
    );
  }
}

export const weatherController = new WeatherController();
