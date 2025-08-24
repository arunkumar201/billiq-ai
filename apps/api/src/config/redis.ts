import Redis, {
  Cluster,
  ClusterNode,
  ClusterOptions,
  RedisOptions,
} from 'ioredis';
import { env } from './load-env';

/**
 * Shared ioredis client instance
 */
let redisClient: Redis | Cluster | null = null;

/**
 * Get or create shared Redis client
 */
export const getRedisClient = (): Redis | Cluster => {
  if (!redisClient) {
    const config = getRedisConnectionConfig();

    if (config.isCluster) {
      redisClient = new Cluster(config.nodes, config.options);
    } else {
      redisClient = new Redis(config.options);
    }
  }

  return redisClient;
};

/**
 * Parse Redis cluster nodes from environment variable
 */
export const parseClusterNodes = (): ClusterNode[] => {
  if (!env.REDIS_CLUSTER_NODES) {
    return [{ host: env.REDIS_HOST, port: env.REDIS_PORT }];
  }

  return env.REDIS_CLUSTER_NODES.split(',').map((node) => {
    const [host, port] = node.trim().split(':');
    return {
      host: host || env.REDIS_HOST,
      port: port ? parseInt(port, 10) : env.REDIS_PORT,
    };
  });
};

/**
 * Create base Redis options (common for both single node and cluster)
 */
const createBaseRedisOptions = (): Partial<RedisOptions> => {
  const options: Partial<RedisOptions> = {
    keepAlive: 30000,
    commandTimeout: 5000,
    connectTimeout: 20000,
    lazyConnect: true,
    maxRetriesPerRequest: 3,
  };

  if (env.REDIS_USERNAME) {
    options.username = env.REDIS_USERNAME;
  }
  if (env.REDIS_PASSWORD) {
    options.password = env.REDIS_PASSWORD;
  }

  return options;
};

/**
 * Redis connection options for single node
 */
export const createRedisConnectionOptions = (): RedisOptions => {
  return {
    ...createBaseRedisOptions(),
    host: env.REDIS_HOST,
    port: env.REDIS_PORT,
    db: env.REDIS_DB,
  };
};

/**
 * Redis cluster connection options
 */
export const createRedisClusterOptions = (): ClusterOptions => {
  return {
    ...createBaseRedisOptions(),
    enableReadyCheck: env.REDIS_CLUSTER_ENABLE_READY_CHECK,
    retryDelayOnFailover: env.REDIS_CLUSTER_RETRY_DELAY,
    retryDelayOnClusterDown: env.REDIS_CLUSTER_RETRY_DELAY,
    clusterRetryStrategy(times) {
      if (times >= env.REDIS_CLUSTER_RETRY_ATTEMPTS) {
        return null;
      }
      return env.REDIS_CLUSTER_RETRY_DELAY;
    },
    maxRedirections: env.REDIS_CLUSTER_MAX_REDIRECTIONS,
    scaleReads: env.REDIS_CLUSTER_SCALE_READS,
    redisOptions: {
      db: env.REDIS_DB,
      username: env.REDIS_USERNAME,
      password: env.REDIS_PASSWORD,
    },
  };
};

/**
 * Get Redis connection configuration based on cluster mode
 */
export const getRedisConnectionConfig = () => {
  const hasValidClusterNodes =
    env.REDIS_CLUSTER_NODES && env.REDIS_CLUSTER_NODES.trim().length > 0;

  if (env.REDIS_CLUSTER_ENABLED && hasValidClusterNodes) {
    return {
      isCluster: true,
      nodes: parseClusterNodes(),
      options: createRedisClusterOptions(),
    };
  }

  return {
    isCluster: false,
    options: createRedisConnectionOptions(),
  };
};

/**
 * BullMQ default job options
 */
export const bullmqJobOptions = {
  delay: env.BULLMQ_DEFAULT_JOB_OPTIONS_DELAY,
  attempts: env.BULLMQ_DEFAULT_JOB_OPTIONS_ATTEMPTS,
  backoff: {
    type: env.BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_TYPE as
      | 'exponential'
      | 'fixed',
    delay: env.BULLMQ_DEFAULT_JOB_OPTIONS_BACKOFF_DELAY,
  },
};

/**
 * Cache configuration
 */
export const cacheConfig = {
  ttl: env.CACHE_TTL * 1000,
  max: env.CACHE_MAX_ITEMS,
};

/**
 * BullMQ connection configuration
 */
export const bullmqConnection = {
  connection: getRedisConnectionConfig().isCluster
    ? createRedisClusterOptions()
    : createRedisConnectionOptions(),
  prefix: env.BULLMQ_PREFIX,
  defaultJobOptions: bullmqJobOptions,
} as const;
