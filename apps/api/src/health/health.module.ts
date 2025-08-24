import { Module } from '@nestjs/common';
import { DatabaseModule } from '../modules/prisma/prisma.module';
import { RedisModule } from '../modules/redis';
import { HealthController } from './health.controller';

@Module({
  imports: [DatabaseModule, RedisModule],
  controllers: [HealthController],
})
export class HealthModule {}
