import { BullRootModuleOptions } from '@nestjs/bullmq';
import { ConnectionOptions } from 'bullmq';
import { RedisOptions } from 'ioredis';
import { env } from './load-env';

/**
 * Redis configuration interface for both ioredis and BullMQ
 */
export interface RedisConfig {
  /** Redis connection options */
  connection: ConnectionOptions | RedisOptions;
  /** BullMQ specific configuration */
  bullmq: BullRootModuleOptions;
  /** Cache configuration */
  cache: {
    ttl: number;
    maxItems: number;
  };
}

/**
 * Redis connection options for ioredis
 */
export const createRedisConnectionOptions = (): RedisOptions => {
  const baseOptions: RedisOptions = {
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    db: env.REDIS_DB,
    maxRetriesPerRequest: 3,
    keepAlive: 30000,
    commandTimeout: 5000,
    keyPrefix: env.BULLMQ_PREFIX,
    connectTimeout: 20000, // 10 seconds
    lazyConnect: true,
  };

  if (env.REDIS_USERNAME) {
    baseOptions.username = env.REDIS_USERNAME;
  }
  if (env.REDIS_PASSWORD) {
    baseOptions.password = env.REDIS_PASSWORD;
  }
  if (env.REDIS_TLS) {
    baseOptions.tls = {
      rejectUnauthorized: false,
    };
  }
  return baseOptions;
};

/**
 * Main Redis configuration object
 */
export const RedisConfig: RedisConfig = {
  connection: createRedisConnectionOptions(),
  bullmq: {
    connection: createRedisConnectionOptions(),
    prefix: env.BULLMQ_PREFIX,
    defaultJobOptions: {
      delay: env.BULLMQ_DEFAULT_JOB_OPTIONS_DELAY,
      attempts: env.BULLMQ_DEFAULT_JOB_OPTIONS_ATTEMPTS,
      backoff: {
        type: env.BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_TYPE as
          | 'exponential'
          | 'fixed',
        delay: env.BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_DELAY,
      },
    },
  },
  cache: {
    ttl: env.CACHE_TTL,
    maxItems: env.CACHE_MAX_ITEMS,
  },
};

/**
 * BullMQ connection configuration
 */
export const getBullMQConnection = () => ({
  connection: RedisConfig.connection as ConnectionOptions,
  prefix: RedisConfig.bullmq.prefix,
  defaultJobOptions: RedisConfig.bullmq.defaultJobOptions,
});

/**
 * Cache manager Redis configuration
 */
export const getCacheRedisConfig = () => ({
  store: 'redis',
  host: env.REDIS_HOST,
  port: env.REDIS_PORT,
  username: env.REDIS_USERNAME,
  password: env.REDIS_PASSWORD,
  db: env.REDIS_DB,
  ttl: RedisConfig.cache.ttl,
  max: RedisConfig.cache.maxItems,
  maxRetriesPerRequest: 3,
  lazyConnect: true,
  keepAlive: 30000,
  connectTimeout: 10000,
  commandTimeout: 5000,
});
