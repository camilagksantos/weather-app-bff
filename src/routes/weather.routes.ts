import { Router } from 'express';
import { weatherController } from '../controllers/weather.controller';
import { validateWeatherQuery } from '../middleware/validation.middleware';

const router = Router();

router.get('/current', validateWeatherQuery, (req, res, next) =>
  weatherController.getCurrentWeather(req, res, next)
);

router.get('/health', (req, res) => weatherController.healthCheck(req, res));

export default router;
