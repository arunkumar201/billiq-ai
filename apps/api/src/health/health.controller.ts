import { Controller, Get } from '@nestjs/common';
import { CacheService } from '../modules/cache/cache.service';
import { PrismaService } from '../modules/prisma/prisma.service';
import { RedisService } from '../modules/redis';

@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly cache: CacheService,
  ) {}

  @Get()
  async check() {
    const [dbHealth, redisHealth, cacheHealth] = await Promise.all([
      this.prisma.healthCheck(),
      this.redis.healthCheck(),
      this.cache.healthCheck(),
    ]);

    const allHealthy = dbHealth && redisHealth && cacheHealth;

    return {
      status: allHealthy ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      services: {
        database: dbHealth ? 'healthy' : 'unhealthy',
        redis: redisHealth ? 'healthy' : 'unhealthy',
        cache: cacheHealth ? 'healthy' : 'unhealthy',
      },
      cluster: {
        mode: this.redis.isCluster() ? 'cluster' : 'single-node',
      },
    };
  }

  @Get('db')
  async databaseHealth() {
    const isHealthy = await this.prisma.healthCheck();
    return {
      status: isHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('redis')
  async redisHealth() {
    const isHealthy = await this.redis.healthCheck();
    return {
      status: isHealthy ? 'healthy' : 'unhealthy',
      mode: this.redis.isCluster() ? 'cluster' : 'single-node',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('cache')
  async cacheHealth() {
    const isHealthy = await this.cache.healthCheck();
    return {
      status: isHealthy ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
    };
  }
}
