/* eslint-disable @typescript-eslint/no-unsafe-call */
import { env } from '@/config/load-env';
import { getRedisConnectionConfig } from '@/config/redis';
import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import Redis, { Cluster } from 'ioredis';
@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private redisClient: Redis | Cluster;
  private isClusterMode: boolean = false;

  onModuleInit() {
    this.initializeRedis();
  }

  async onModuleDestroy() {
    if (this.redisClient) {
      try {
        await this.redisClient.quit();
        this.logger.log('🚮 Redis client disconnected successfully');
      } catch (error) {
        this.logger.error('Failed to disconnect Redis client:', error);
      }
    }
  }

  /**
   * Initialize Redis connection based on configuration
   */
  private initializeRedis() {
    try {
      const config = getRedisConnectionConfig();

      if (config.isCluster) {
        this.initializeCluster();
      } else {
        this.initializeSingleNode();
      }
      this.logger.log('Redis service initialized successfully');
    } catch (error) {
      this.logger.error('Failed to initialize Redis connection:', error);
      // Don't throw error to prevent app startup failure
      this.logger.warn(
        'Redis connection will be established lazily on first use',
      );
    }
  }

  /**
   * Initialize Redis cluster connection
   */
  private initializeCluster(): void {
    const config = getRedisConnectionConfig();
    this.redisClient = new Cluster(config.nodes, config.options);
    this.isClusterMode = env.REDIS_CLUSTER_ENABLED;

    this.redisClient.on('connect', () => {
      this.logger.log('Redis cluster connected successfully');
    });

    this.redisClient.on('error', (error) => {
      this.logger.error('Redis cluster error:', error);
    });

    this.redisClient.on('close', () => {
      this.logger.log('Redis cluster connection closed');
    });

    this.redisClient.on('node error', (error, node) => {
      const nodeHost = node.split(':')[0];
      const nodePort = node.split(':')[1];
      this.logger.error(
        `Redis cluster node error on ${nodeHost}:${nodePort}:`,
        error,
      );
    });

    this.redisClient.on('ready', () => {
      this.logger.log('Redis cluster is ready');
    });
  }

  /**
   * Initialize single node Redis connection
   */
  private initializeSingleNode() {
    const config = getRedisConnectionConfig();
    this.redisClient = new Redis(config.options);
    this.isClusterMode = false;

    this.redisClient.on('connect', () => {
      this.logger.log('Redis single node connected successfully');
    });

    this.redisClient.on('error', (error) => {
      this.logger.error('Redis single node error:', error);
    });

    this.redisClient.on('close', () => {
      this.logger.log('Redis single node connection closed');
    });

    this.redisClient.on('ready', () => {
      this.logger.log('Redis single node is ready');
    });
  }
  /**
   * Get the Redis client instance
   */
  getClient(): Redis | Cluster {
    if (!this.redisClient) {
      this.logger.warn('Redis client not initialized, initializing now...');
      // Initialize synchronously for immediate use
      const config = getRedisConnectionConfig();
      if (config.isCluster) {
        this.initializeCluster();
      } else {
        this.initializeSingleNode();
      }
    }
    return this.redisClient;
  }

  /**
   * Check if Redis is in cluster mode
   */
  isCluster(): boolean {
    return this.isClusterMode;
  }

  /**
   * Get Redis configuration
   */
  getConfig(): Redis | Cluster {
    return this.redisClient;
  }

  /**
   * Health check for Redis
   */
  async healthCheck(): Promise<boolean> {
    try {
      if (!this.redisClient) {
        this.logger.warn('Redis client not initialized for health check');
        return false;
      }

      const result = await this.redisClient.ping();
      return result === 'PONG';
    } catch (error) {
      this.logger.error('Redis health check failed:', error);
      return false;
    }
  }

  /**
   * Execute a Redis command
   */
  async executeCommand<T>(command: string, ...args: any[]): Promise<T> {
    if (!this.redisClient) {
      throw new Error('Redis client not initialized');
    }
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.redisClient.call(command, ...args) as Promise<T>;
  }
}
