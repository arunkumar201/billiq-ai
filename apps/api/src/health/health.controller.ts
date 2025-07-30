import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../modules/prisma/prisma.service';

@Controller('health')
export class HealthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get()
  async check() {
    const dbHealth = await this.prisma.healthCheck();

    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: dbHealth,
      },
    };
  }

  @Get('db')
  async databaseHealth() {
    return this.prisma.healthCheck();
  }
}
