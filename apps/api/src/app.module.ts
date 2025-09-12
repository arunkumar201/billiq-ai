import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MetricsController } from './common/controllers/metrics.controller';
import { RequestLoggingInterceptor } from './common/interceptors/request-logging.interceptor';
import { MonitoringMiddleware } from './common/middleware/monitoring.middleware';
import { ObservabilityModule } from './common/modules/observability.module';
import { envSchema } from './config/env';
import { HealthModule } from './health/health.module';
import { AuthModule } from './modules/auth/auth.module';
import { AwsModule } from './modules/aws/aws.module';
import { BullmqModule } from './modules/bullmq/bullmq.module';
import { AppCacheModule } from './modules/cache';
import { EmailModule } from './modules/email/email.module';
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
          console.error('❌ Invalid environment variables:', result.error.flatten().fieldErrors);
          throw new Error('Invalid environment configuration');
        }
        return result.data;
      },
    }),
    LoggerModule.forRoot({
      pinoHttp: {
        level: process.env.NODE_ENV !== 'production' ? 'debug' : 'info',
        transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty' } : undefined,
      },
    }),
    ObservabilityModule,
    DatabaseModule,
    RedisModule,
    AppCacheModule,
    AuthModule,
    UsersModule,
    HealthModule,
    BullmqModule,
    AwsModule,
    EmailModule,
  ],
  controllers: [AppController, MetricsController],
  providers: [AppService, RequestLoggingInterceptor],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(MonitoringMiddleware).forRoutes('*');
  }
}
