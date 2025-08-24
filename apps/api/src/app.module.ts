import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { envSchema } from './config/env';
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
      validate: (config) => {
        const result = envSchema.safeParse(config);
        if (!result.success) {
          console.error(
            '❌ Invalid environment variables:',
            result.error.flatten().fieldErrors,
          );
          throw new Error('Invalid environment configuration');
        }
        return result.data;
      },
    }),
    DatabaseModule,
    RedisModule,
    AppCacheModule,
    AuthModule,
    UsersModule,
    HealthModule,
    BullmqModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
