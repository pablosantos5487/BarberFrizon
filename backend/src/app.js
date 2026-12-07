import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import { apiLimiter } from './middlewares/rateLimit.js';
import routes from './routes/index.js';
import { AppError } from './utils/AppError.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  if (env.trustProxy) app.set('trust proxy', 1);

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        // Sem Origin (curl, health checks) ou origem autorizada.
        if (!origin || env.corsOrigins.includes(origin)) return callback(null, true);
        return callback(new AppError(403, 'Origem não autorizada.'));
      },
      methods: ['GET', 'POST'],
    })
  );
  app.use(express.json({ limit: '10kb' }));

  app.use('/api', apiLimiter, routes);

  app.use(notFound);
  app.use(errorHandler);
  return app;
}
