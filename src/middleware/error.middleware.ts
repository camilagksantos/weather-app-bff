import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger.config';
import { ApiResponse } from '../utils/api-response.util';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  const statusCode = (err as any).statusCode || 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json(ApiResponse.error(message, statusCode));
};
