import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PinoLogger } from 'nestjs-pino';
import { MetricsService } from '../common/services/metrics.service';
import { PinoLoggerService } from '../common/services/pino-logger.service';
import { CacheService } from '../modules/cache/cache.service';
import { PrismaService } from '../modules/prisma/prisma.service';
import { RedisService } from '../modules/redis';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  private readonly logger: PinoLoggerService;

  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly cache: CacheService,
    private readonly pinoLogger: PinoLogger,
    private readonly metrics: MetricsService,
  ) {
    this.logger = new PinoLoggerService(pinoLogger);
    this.logger.setContext('HealthController');
  }

  @Get()
  @ApiOperation({ summary: 'Get overall health status' })
  @ApiResponse({
    status: 200,
    description: 'Health check completed successfully',
  })
  @ApiResponse({ status: 500, description: 'Health check failed' })
  async check() {
    const startTime = Date.now();

    try {
      const [dbHealth, redisHealth, cacheHealth] = await Promise.all([
        this.checkDatabaseHealth(),
        this.checkRedisHealth(),
        this.checkCacheHealth(),
      ]);

      const allHealthy = dbHealth.healthy && redisHealth.healthy && cacheHealth.healthy;
      const duration = Date.now() - startTime;

      // Record health check metrics
      const healthCheckDuration =
        this.metrics.getCustomMetric('health_check_duration') ||
        this.metrics.createHistogram(
          'health_check_duration',
          'Health check duration in milliseconds',
        );
      if (healthCheckDuration && 'observe' in healthCheckDuration) {
        healthCheckDuration.observe(duration);
      }

      const healthStatus =
        this.metrics.getCustomMetric('health_check_status') ||
        this.metrics.createGauge(
          'health_check_status',
          'Health check status (1=healthy, 0=unhealthy)',
          ['service'],
        );
      if (healthStatus && 'set' in healthStatus) {
        healthStatus.set({ service: 'overall' }, allHealthy ? 1 : 0);
        healthStatus.set({ service: 'database' }, dbHealth.healthy ? 1 : 0);
        healthStatus.set({ service: 'redis' }, redisHealth.healthy ? 1 : 0);
        healthStatus.set({ service: 'cache' }, cacheHealth.healthy ? 1 : 0);
      }

      const result = {
        status: allHealthy ? 'ok' : 'degraded',
        timestamp: new Date().toISOString(),
        duration: `${duration}ms`,
        services: {
          database: dbHealth,
          redis: redisHealth,
          cache: cacheHealth,
        },
        cluster: {
          mode: this.redis.isCluster() ? 'cluster' : 'single-node',
        },
      };

      this.logger.logWithMetadata('info', 'Health check completed', {
        status: result.status,
        duration,
        services: {
          database: dbHealth.status,
          redis: redisHealth.status,
          cache: cacheHealth.status,
        },
      });

      return result;
    } catch (error) {
      const duration = Date.now() - startTime;
      const errorToLog = error instanceof Error ? error : new Error(String(JSON.stringify(error)));
      this.logger.logError(errorToLog, 'HealthController', { duration });
      this.metrics.recordError('health_check_error', 'critical');

      throw error;
    }
  }

  private async checkDatabaseHealth(): Promise<{
    healthy: boolean;
    status: string;
    responseTime?: number;
  }> {
    const startTime = Date.now();
    try {
      const isHealthy = await this.prisma.healthCheck();
      const responseTime = Date.now() - startTime;
      return {
        healthy: !!isHealthy,
        status: isHealthy ? 'healthy' : 'unhealthy',
        responseTime,
      };
    } catch (error) {
      const responseTime = Date.now() - startTime;
      const errorName = error instanceof Error ? error.name : 'UnknownError';
      this.metrics.recordDatabaseError('health_check', errorName);
      return {
        healthy: false,
        status: 'unhealthy',
        responseTime,
      };
    }
  }

  private async checkRedisHealth(): Promise<{
    healthy: boolean;
    status: string;
    responseTime?: number;
  }> {
    const startTime = Date.now();
    try {
      const isHealthy = await this.redis.healthCheck();
      const responseTime = Date.now() - startTime;
      return {
        healthy: isHealthy,
        status: isHealthy ? 'healthy' : 'unhealthy',
        responseTime,
      };
    } catch (error) {
      this.logger.error(JSON.stringify(error), 'RedisHealthCheck');
      const responseTime = Date.now() - startTime;
      this.metrics.recordError('redis_health_check_error', 'high');
      return {
        healthy: false,
        status: 'unhealthy',
        responseTime,
      };
    }
  }

  private async checkCacheHealth(): Promise<{
    healthy: boolean;
    status: string;
    responseTime?: number;
  }> {
    const startTime = Date.now();
    try {
      const isHealthy = await this.cache.healthCheck();
      const responseTime = Date.now() - startTime;
      return {
        healthy: isHealthy,
        status: isHealthy ? 'healthy' : 'unhealthy',
        responseTime,
      };
    } catch (error) {
      this.logger.error(JSON.stringify(error), 'CacheHealthCheck');
      const responseTime = Date.now() - startTime;
      this.metrics.recordError('cache_health_check_error', 'medium');
      return {
        healthy: false,
        status: 'unhealthy',
        responseTime,
      };
    }
  }

  @Get('db')
  @ApiOperation({ summary: 'Get database health status' })
  @ApiResponse({ status: 200, description: 'Database health check completed' })
  async databaseHealth() {
    const result = await this.checkDatabaseHealth();
    return {
      ...result,
      timestamp: new Date().toISOString(),
    };
  }

  @Get('redis')
  @ApiOperation({ summary: 'Get Redis health status' })
  @ApiResponse({ status: 200, description: 'Redis health check completed' })
  async redisHealth() {
    const result = await this.checkRedisHealth();
    return {
      ...result,
      mode: this.redis.isCluster() ? 'cluster' : 'single-node',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('cache')
  @ApiOperation({ summary: 'Get cache health status' })
  @ApiResponse({ status: 200, description: 'Cache health check completed' })
  async cacheHealth() {
    const result = await this.checkCacheHealth();
    return {
      ...result,
      timestamp: new Date().toISOString(),
    };
  }
}
