import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config/env.config';
import { httpLogger } from './middleware/logger.middleware';
import { errorHandler } from './middleware/error.middleware';
import routes from './routes';

const app: Application = express();

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(
  cors({
    origin: config.allowedOrigins,
    credentials: true,
  })
);

// Rate Limiting
const limiter = rateLimit({
  windowMs: config.rateLimitWindow * 60 * 1000,
  max: config.rateLimitMax,
  message: 'Too many requests from this IP, please try again later.',
});
app.use('/api', limiter);

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Logger
app.use(httpLogger);

// Routes
app.use('/api', routes);

// Health Check Root
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
  });
});

// Error Handler
app.use(errorHandler);

export default app;
