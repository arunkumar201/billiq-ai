import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { LoggerModule } from 'nestjs-pino';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MetricsController } from './common/controllers/metrics.controller';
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
        level: process.env.LOG_LEVEL || (process.env.NODE_ENV !== 'production' ? 'debug' : 'info'),

        // Generate UUID-based request IDs for proper tracing
        genReqId: (req) => {
          // Use existing request ID from headers or generate new UUID
          return req.headers['x-request-id'] as string || randomUUID();
        },

        // Add custom properties to every log
        customProps: (req) => ({
          traceId: req.id, // Use Pino's generated request ID as trace ID
          context: 'HTTP',
        }),

        // Redact sensitive data from logs
        redact: {
          paths: [
            'req.headers.authorization',
            'req.headers.cookie',
            'req.headers["x-api-key"]',
            '*.password',
            '*.token',
            '*.secret',
            '*.apiKey',
          ],
          remove: true,
        },

        // Custom serializers for better log structure
        serializers: {
          req: (req) => ({
            id: req.id,
            method: req.method,
            url: req.url,
            query: req.query,
            params: req.params,
            headers: {
              host: req.headers.host,
              'user-agent': req.headers['user-agent'],
              'content-type': req.headers['content-type'],
            },
            remoteAddress: req.remoteAddress,
            remotePort: req.remotePort,
          }),
          res: (res) => ({
            statusCode: res.statusCode,
            headers: {
              'content-type': res.headers?.['content-type'],
            },
          }),
          err: (err) => ({
            type: err.type,
            message: err.message,
            stack: err.stack,
            name: err.name,
          }),
        },

        // Customize log message format
        customSuccessMessage: (req, res, responseTime) => {
          return `${req.method} ${req.url} ${res.statusCode} - ${responseTime}ms`;
        },

        customErrorMessage: (req, res, err) => {
          return `${req.method} ${req.url} ${res.statusCode} - ${err.message}`;
        },

        // Development: pretty print with colors
        // Production: structured JSON to stdout (for container log collection)
        transport: process.env.NODE_ENV !== 'production'
          ? {
              target: 'pino-pretty',
              options: {
                colorize: true,
                translateTime: 'yyyy-mm-dd HH:MM:ss.l',
                ignore: 'pid,hostname',
                singleLine: false,
                messageFormat: '{context} {msg}',
              }
            }
          : undefined,

        // Auto-log all HTTP requests
        autoLogging: true,

        // Customize which requests to log
        customAttributeKeys: {
          req: 'request',
          res: 'response',
          err: 'error',
          responseTime: 'duration',
        },
      },
    }),
    ObservabilityModule,
    DatabaseModule,
    RedisModule,
    AppCacheModule,
    ConnectorsModule,
    AuthModule,
    UsersModule,
    HealthModule,
    BullmqModule,
    AwsModule,
    EmailModule,
  ],
  controllers: [AppController, MetricsController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(MonitoringMiddleware).forRoutes('*');
  }
}
