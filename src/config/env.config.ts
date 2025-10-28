import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  nodeEnv: string;
  port: number;
  weatherApiKey: string;
  weatherApiUrl: string;
  allowedOrigins: string[];
  cacheTtl: number;
  rateLimitWindow: number;
  rateLimitMax: number;
}

const getEnvConfig = (): EnvConfig => {
  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    weatherApiKey: process.env.WEATHER_API_KEY || '',
    weatherApiUrl: process.env.WEATHER_API_URL || 'https://api.openweathermap.org/data/2.5',
    allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:4200'],
    cacheTtl: parseInt(process.env.CACHE_TTL || '300000', 10),
    rateLimitWindow: parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10),
    rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
  };
};

export const config = getEnvConfig();
