import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { env } from './config/load-env';
import { HealthModule } from './health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { BullmqModule } from './modules/bullmq/bullmq.module';
import { AppCacheModule } from './modules/cache';
import { DatabaseModule } from './modules/prisma/prisma.module';
import { RedisModule } from './modules/redis';
import { UsersModule } from './modules/users/users.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      load: [() => env],
    }),
    DatabaseModule,
    RedisModule,
    AppCacheModule,
    AuthModule,
    UsersModule,
    ...(env.NODE_ENV !== 'production' ? [HealthModule] : []),
    BullmqModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
