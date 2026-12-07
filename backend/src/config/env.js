import 'dotenv/config';

const list = (value, fallback) =>
  value
    ? value
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)
    : fallback;

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3001,
  corsOrigins: list(process.env.CORS_ORIGINS, ['http://localhost:5173']),
  timezone: process.env.TIMEZONE || 'America/Sao_Paulo',
  trustProxy: process.env.TRUST_PROXY === 'true',
  databaseUrl: process.env.DATABASE_URL || '',
};

export const isProd = env.nodeEnv === 'production';
