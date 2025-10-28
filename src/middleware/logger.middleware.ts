import morgan from 'morgan';
import logger from '../config/logger.config';

const stream = {
  write: (message: string) => {
    logger.http(message.trim());
  },
};

export const httpLogger = morgan(
  ':method :url :status :res[content-length] - :response-time ms',
  { stream }
);
