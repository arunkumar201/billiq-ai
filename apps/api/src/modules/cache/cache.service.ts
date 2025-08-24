/* eslint-disable @typescript-eslint/no-unsafe-return */

import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';

import { Cache, Store } from 'cache-manager';

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  /**
   * Get value from cache
   */
  async get<T>(key: string): Promise<T | undefined> {
    try {
      return await this.cacheManager.get<T>(key);
    } catch (error) {
      this.logger.error(`Failed to get cache key ${key}:`, error);
      return undefined;
    }
  }

  /**
   * Set value in cache
   */
  async set<T>(key: string, value: T, ttl?: number): Promise<void> {
    try {
      await this.cacheManager.set(key, value, ttl);
    } catch (error) {
      this.logger.error(`Failed to set cache key ${key}:`, error);
    }
  }

  /**
   * Delete value from cache
   */
  async del(key: string): Promise<void> {
    try {
      await this.cacheManager.del(key);
    } catch (error) {
      this.logger.error(`Failed to delete cache key ${key}:`, error);
    }
  }

  /**
   * Clear all cache
   */
  async reset(): Promise<void> {
    try {
      await this.cacheManager.store.reset();
    } catch (error) {
      this.logger.error('Failed to reset cache:', error);
    }
  }

  /**
   * Get multiple values from cache
   */
  async mget<T>(...keys: string[]): Promise<(T | undefined)[]> {
    try {
      const results = await Promise.all(
        keys.map((key) => this.cacheManager.get<T>(key)),
      );
      return results;
    } catch (error) {
      this.logger.error(`Failed to get multiple cache keys:`, error);
      return keys.map(() => undefined);
    }
  }

  /**
   * Set multiple values in cache
   */
  async mset<T>(
    keyValuePairs: Array<{ key: string; value: T; ttl?: number }>,
  ): Promise<void> {
    try {
      await Promise.all(
        keyValuePairs.map(({ key, value, ttl }) =>
          this.cacheManager.set(key, value, ttl),
        ),
      );
    } catch (error) {
      this.logger.error('Failed to set multiple cache keys:', error);
    }
  }

  /**
   * Check if key exists in cache
   */
  async exists(key: string): Promise<boolean> {
    try {
      const value = await this.cacheManager.get(key);
      return value !== undefined && value !== null;
    } catch (error) {
      this.logger.error(`Failed to check cache key existence ${key}:`, error);
      return false;
    }
  }

  /**
   * Get cache store for advanced operations
   */
  getStore(): Store {
    return this.cacheManager.store;
  }

  /**
   * Health check for cache
   */
  async healthCheck(): Promise<boolean> {
    try {
      const testKey = 'health-check';
      const testValue = 'ok';

      await this.set(testKey, testValue, 1);
      const result = await this.get(testKey);
      await this.del(testKey);

      return result === testValue;
    } catch (error) {
      this.logger.error('Cache health check failed:', error);
      return false;
    }
  }
}
