import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  PORT: z.coerce.number().default(3001),
  DATABASE_URL: z.url(),
  ALLOWED_ORIGINS: z.string().optional(),
  WEB_URL: z.url().optional().default('http://localhost:3000'),
  API_URL: z.url().optional().default('http://localhost:3001'),

  // AWS Configuration
  APP_NAME: z.string().default('billiq-ai'),
  AWS_REGION: z.string().default('ap-south-1'),
  AWS_ACCOUNT_ID: z.string().optional(),
  AWS_KMS_KEY_ID: z.string().optional(),
  DEFAULT_FROM_EMAIL: z.string().email().optional(),
  // Optional credentials if not using default provider chain
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_SESSION_TOKEN: z.string().optional(),

  // Redis / BullMQ configuration
  REDIS_HOST: z.string().default('127.0.0.1'),
  REDIS_PORT: z.coerce.number().default(6379),
  REDIS_USERNAME: z.string().optional(),
  REDIS_PASSWORD: z.string().optional(),
  REDIS_DB: z.coerce.number().default(0),
  REDIS_TLS: z.coerce.boolean().default(false),
  REDIS_CLUSTER_ENABLED: z.coerce.boolean().default(false),
  REDIS_CLUSTER_NODES: z.string().optional(),
  REDIS_CLUSTER_RETRY_ATTEMPTS: z.coerce.number().default(3),
  REDIS_CLUSTER_RETRY_DELAY: z.coerce.number().default(100),
  REDIS_CLUSTER_MAX_REDIRECTIONS: z.coerce.number().default(16),
  REDIS_CLUSTER_ENABLE_READY_CHECK: z.coerce.boolean().default(true),
  REDIS_CLUSTER_SCALE_READS: z.enum(['master', 'slave', 'all']).default('slave'),

  // BullMQ Configuration
  BULLMQ_PREFIX: z.string().default('billiq'),
  BULLMQ_MAX_COMPLETED: z.coerce.number().default(1000),
  BULLMQ_MAX_FAILED: z.coerce.number().default(1000),
  BULLMQ_DEFAULT_JOB_OPTIONS_DELAY: z.coerce.number().default(0),
  BULLMQ_DEFAULT_JOB_OPTIONS_ATTEMPTS: z.coerce.number().default(3),
  BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_TYPE: z.string().default('exponential'),
  BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_DELAY: z.coerce.number().default(2000),

  // Rate Limiting
  THROTTLE_TTL: z.coerce.number().default(60),
  THROTTLE_LIMIT: z.coerce.number().default(100),

  // Logging (Pino)
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
  LOG_FORMAT: z.enum(['json', 'pretty']).default('json'),
  LOG_OUTPUT: z.enum(['console', 'file', 'both']).default('console'),

  // Health Check
  HEALTH_CHECK_ENABLED: z.coerce.boolean().default(true),
  HEALTH_CHECK_DATABASE_TIMEOUT: z.coerce.number().default(5000),
  HEALTH_CHECK_REDIS_TIMEOUT: z.coerce.number().default(3000),

  // Metrics & Monitoring
  METRICS_ENABLED: z.coerce.boolean().default(true),
  METRICS_PORT: z.coerce.number().default(9090),

  // Cache Configuration
  CACHE_TTL: z.coerce.number().default(300), // 5 minutes
  CACHE_MAX_ITEMS: z.coerce.number().default(1000),

  // API Configuration
  API_RATE_LIMIT_WINDOW: z.coerce.number().default(900000), // 15 minutes
  API_RATE_LIMIT_MAX_REQUESTS: z.coerce.number().default(1000),
  API_TIMEOUT: z.coerce.number().default(30000), // 30 seconds

  // Security
  CORS_ENABLED: z.coerce.boolean().default(true),
  HELMET_ENABLED: z.preprocess((value) => value === true, z.boolean()).default(false),

  // Worker Configuration
  WORKER_CONCURRENCY: z.coerce.number().default(5),
  WORKER_MAX_STALLED_COUNT: z.coerce.number().default(1),
  WORKER_STALLED_INTERVAL: z.coerce.number().default(30000),
  HOST: z.string().default('localhost'),

  // Observability Configuration
  OBSERVABILITY_ENABLED: z.coerce.boolean().default(false),
  METRICS_ENDPOINT: z.string().default('/metrics'),
  TRACING_ENABLED: z.coerce.boolean().default(true),
  LOG_RETENTION_DAYS: z.coerce.number().default(30),
});

export type EnvVars = z.infer<typeof envSchema>;
