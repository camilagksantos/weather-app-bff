import app from './app';
import { config } from './config/env.config';
import logger from './config/logger.config';

const PORT = config.port;

const server = app.listen(PORT, '0.0.0.0', () => {
  logger.info(`🚀 BFF Server running on port ${PORT}`);
  logger.info(`📍 Environment: ${config.nodeEnv}`);
  logger.info(`🌐 CORS enabled for: ${config.allowedOrigins.join(', ')}`);
});

// Graceful Shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT signal received: closing HTTP server');
  server.close(() => {
    logger.info('HTTP server closed');
    process.exit(0);
  });
});
