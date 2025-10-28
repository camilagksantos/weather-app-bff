import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  nodeEnv: string;
  port: number;
  javaBackendUrl: string;
  allowedOrigins: string[];
  cacheTtl: number;
  rateLimitWindow: number;
  rateLimitMax: number;
}

const getEnvConfig = (): EnvConfig => {
  return {
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || '3000', 10),
    javaBackendUrl: process.env.JAVA_BACKEND_URL || 'http://localhost:8080/api',
    allowedOrigins: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:4200'],
    cacheTtl: parseInt(process.env.CACHE_TTL || '300000', 10),
    rateLimitWindow: parseInt(process.env.RATE_LIMIT_WINDOW || '15', 10),
    rateLimitMax: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
  };
};

export const config = getEnvConfig();