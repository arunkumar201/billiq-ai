import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis, { Cluster } from 'ioredis';
import { RedisConfig, createRedisConnectionOptions } from '../../config/redis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private redisClient: Redis | Cluster;
  private isClusterMode: boolean = false;

  async onModuleInit() {
    await this.initializeRedis();
  }

  async onModuleDestroy() {
    if (this.redisClient) {
      await this.redisClient.quit();
    }
  }

  /**
   * Initialize Redis connection based on configuration
   */
  private async initializeRedis(): Promise<void> {
    try {
      await this.initializeSingleNode();
    } catch (error) {
      console.error('Failed to initialize Redis connection:', error);
      throw error;
    }
  }

  /**
   * Initialize single node Redis connection
   */
  private async initializeSingleNode(): Promise<void> {
    const options = createRedisConnectionOptions();
    this.redisClient = new Redis(options);
    this.isClusterMode = false;

    this.redisClient.on('connect', () => {
      console.log('Redis single node connected successfully');
    });

    this.redisClient.on('error', (error) => {
      console.error('Redis single node error:', error);
    });

    this.redisClient.on('close', () => {
      console.log('Redis single node connection closed');
    });

    // Wait for connection to be ready
    await this.redisClient.ping();
  }
  /**
   * Get the Redis client instance
   */
  getClient(): Redis | Cluster {
    if (!this.redisClient) {
      throw new Error('Redis client not initialized');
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
  getConfig(): RedisConfig {
    return RedisConfig;
  }

  /**
   * Health check for Redis
   */
  async healthCheck(): Promise<boolean> {
    try {
      if (this.redisClient) {
        await this.redisClient.ping();
        return true;
      }
      return false;
    } catch (error) {
      console.error('Redis health check failed:', error);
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
    return this.redisClient.call(command, ...args) as Promise<T>;
  }
}
