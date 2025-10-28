import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import { ApiResponse } from '../utils/api-response.util';

const weatherQuerySchema = Joi.object({
  city: Joi.string().required().min(2).max(100).trim(),
  units: Joi.string().valid('metric', 'imperial').optional(),
});

export const validateWeatherQuery = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { error } = weatherQuerySchema.validate(req.query);

  if (error) {
    res.status(400).json(
      ApiResponse.error(
        'Validation error',
        400,
        error.details.map((d) => d.message)
      )
    );
    return;
  }

  next();
};
