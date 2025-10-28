import { Router } from 'express';
import { weatherController } from '../controllers/weather.controller';
import { validateWeatherQuery } from '../middleware/validation.middleware';

const router = Router();

router.get(
  '/current',
  validateWeatherQuery,
  (req, res) => weatherController.getCurrentWeather(req, res)
);

export default router;