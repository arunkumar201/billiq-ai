/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-base-to-string */
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import compression from 'compression';
import { NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { RequestLoggingInterceptor } from './common/interceptors/request-logging.interceptor';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { CustomLoggerService } from './common/services/logger.service';
import { MetricsService } from './common/services/metrics.service';
import { EnvVars } from './config/env';
import responseTime from 'response-time';

interface TimeoutResponse {
  statusCode: number;
  message: string;
  timestamp: string;
  path: string;
}

async function bootstrap(): Promise<INestApplication> {
  const app = await NestFactory.create(AppModule, {
    snapshot: true,
    bufferLogs: true,
  });

  // Get services
  const configService = app.get(ConfigService<EnvVars>);
  const logger = app.get(CustomLoggerService);
  const metricsService = app.get(MetricsService);

  // Set logger context and use it for the app
  logger.setContext('Bootstrap');
  app.useLogger(logger);

  // Enable compression
  app.use(compression());

  // Add response time middleware for metrics
  app.use(
    responseTime((req: Request, res: Response, time: number) => {
      const route = req.route?.path || req.url || '/';
      metricsService.recordHttpRequest(req.method, route, res.statusCode, time);
    }),
  );
  // Security middleware
  const helmetEnabled = configService.get('HELMET_ENABLED');

  if (helmetEnabled === 'true' || helmetEnabled === true) {
    const webUrl = configService.get('WEB_URL');
    const webDomain = webUrl ? new URL(webUrl as string).origin : '';
    console.log('----', webDomain);

    app.use(
      helmet({
        contentSecurityPolicy: {
          directives: {
            defaultSrc: ['self'],
            styleSrc: [
              "'self'",
              "'unsafe-inline'",
              'https://cdn.jsdelivr.net',
              ...(webDomain ? [webDomain] : []),
            ],
            scriptSrc: [
              "'self'",
              "'unsafe-inline'",
              'https://cdn.jsdelivr.net',
              ...(webDomain ? [webDomain] : []),
            ],
            imgSrc: [
              "'self'",
              'data:',
              'https:',
              ...(webDomain ? [webDomain] : []),
            ],
            fontSrc: ["'self'", ...(webDomain ? [webDomain] : [])],
            connectSrc: ["'self'", ...(webDomain ? [webDomain] : [])],
            objectSrc: ["'none'"],
            upgradeInsecureRequests: [],
          },
        },
        hsts: {
          maxAge: 31536000,
          includeSubDomains: true,
          preload: true,
        },
      }),
    );
  }

  // Enable CORS
  const corsEnabled = configService.get('CORS_ENABLED');
  if (corsEnabled) {
    const allowedOrigins = configService.get('ALLOWED_ORIGINS');
    const origins = allowedOrigins
      ? allowedOrigins?.split(',').map((origin: string) => origin.trim())
      : [
          'http://localhost:3000',
          'http://localhost:3001',
          'http://127.0.0.1:3000',
          'http://127.0.0.1:3001',
        ];

    app.enableCors({
      origin: origins,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'Accept',
        'X-Requested-With',
        'Origin',
      ],
      maxAge: 86400, // 24 hours
    });
  }

  // Set global prefix early
  app.setGlobalPrefix('api/v1');

  // Global filters
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global interceptors
  app.useGlobalInterceptors(
    new TransformInterceptor(),
    app.get(RequestLoggingInterceptor),
  );

  // Global validation pipe
  const nodeEnv = configService.get('NODE_ENV');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
      disableErrorMessages: nodeEnv === 'production',
    }),
  );

  // Request timeout middleware
  const timeout = configService.get('API_TIMEOUT');
  if (timeout) {
    const timeoutMs = Number(timeout);
    if (Number.isNaN(timeoutMs) || timeoutMs <= 0) {
      logger.warn(
        `Invalid API_TIMEOUT value: ${timeout}, skipping timeout middleware`,
      );
    } else {
      app.use((req: Request, res: Response, next: NextFunction) => {
        const timer = setTimeout(() => {
          if (!res.headersSent) {
            const timeoutResponse: TimeoutResponse = {
              statusCode: 408,
              message: 'Request Timeout',
              timestamp: new Date().toISOString(),
              path: req.url,
            };
            res.status(408).json(timeoutResponse);
          }
        }, timeoutMs);

        // Clear timeout when response finishes
        res.on('finish', () => clearTimeout(timer));
        res.on('close', () => clearTimeout(timer));

        next();
      });
    }
  }

  // Swagger documentation (non-production only)
  if (nodeEnv !== 'production') {
    try {
      const { DocumentBuilder, SwaggerModule } = await import(
        '@nestjs/swagger'
      );

      const config = new DocumentBuilder()
        .setTitle('Billiq AI API')
        .setDescription(
          'Enterprise-level Billiq AI API with BullMQ integration.\n\n' +
            'Useful links:\n' +
            '- Bull Board (Queue Console): http://localhost:3001/api/v1/admin/queues\n' +
            '- Health: http://localhost:3001/api/v1/health',
        )
        .setVersion('1.0.0')
        .addBearerAuth()
        .addTag('Authentication', 'User authentication and authorization')
        .addTag('Users', 'User management endpoints')
        .addTag('Queues', 'Bull Board (Queue Console) at /api/v1/admin/queues')
        .addServer('http://localhost:3001', 'Development server')
        .addServer('https://api.billiq.ai', 'Production server')
        .build();

      const document = SwaggerModule.createDocument(app, config, {
        operationIdFactory: (_controllerKey: string, methodKey: string) =>
          methodKey,
      });

      SwaggerModule.setup('docs', app, document, {
        swaggerOptions: {
          persistAuthorization: true,
          displayRequestDuration: true,
          docExpansion: 'none',
          filter: true,
          showRequestHeaders: true,
        },
        customSiteTitle: 'Billiq AI API Documentation',
        customCss: `
          .swagger-ui .topbar { display: none }
          .swagger-ui .info { margin: 20px 0 }
        `,
      });
    } catch (error) {
      logger.warn('Failed to setup Swagger documentation', String(error));
    }
  }

  // Enable graceful shutdown
  app.enableShutdownHooks();

  const port = configService.get('PORT') || 3001;
  const host = configService.get('HOST') || '0.0.0.0';

  // Validate port
  const portNumber = Number(port);
  if (Number.isNaN(portNumber) || portNumber <= 0 || portNumber > 65535) {
    throw new Error(`Invalid port number: ${port}`);
  }

  await app.listen(portNumber, host);

  // Modern startup banner
  const baseHost = host === '0.0.0.0' ? 'localhost' : host;
  const baseUrl = `http://${baseHost}:${portNumber}`;
  const apiBase = `${baseUrl}/api/v1`;

  const banner = [
    '────────────────────────────────────────────────────────────',
    `🚀 Billiq AI API started`,
    `   env: ${String(nodeEnv)}  pid: ${process.pid}`,
    '────────────────────────────────────────────────────────────',
    `• Base URL        → ${baseUrl}`,
    `• API Base        → ${apiBase}`,
    `• Swagger Docs    → ${baseUrl}/docs`,
    `• Bull Board UI   → ${apiBase}/admin/queues`,
    `• Health          → ${apiBase}/health`,
    `• Auth Docs       → ${apiBase}/auth/docs`,
    '────────────────────────────────────────────────────────────',
  ].join('\n');

  logger.log(banner);

  return app;
}

// Graceful shutdown handlers
async function gracefulShutdown(
  app: INestApplication,
  logger: CustomLoggerService,
  signal: string,
): Promise<void> {
  logger.log(`${signal} received, shutting down gracefully`);
  try {
    await app.close();
    logger.log('Application closed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Error during shutdown:', error as string);
    process.exit(1);
  }
}

// Main bootstrap function with error handling
async function main(): Promise<void> {
  try {
    const app = await bootstrap();
    const logger = app.get(CustomLoggerService);
    logger.setContext('Main');

    // Setup graceful shutdown handlers
    process.on('SIGTERM', () => {
      void gracefulShutdown(app, logger, 'SIGTERM');
    });

    process.on('SIGINT', () => {
      void gracefulShutdown(app, logger, 'SIGINT');
    });

    // Handle unhandled promise rejections
    process.on(
      'unhandledRejection',
      (reason: unknown, promise: Promise<unknown>) => {
        logger.error(
          `Unhandled Rejection at: ${String(promise)} reason: ${String(reason)}`,
        );
        process.exit(1);
      },
    );

    // Handle uncaught exceptions
    process.on('uncaughtException', (error: Error) => {
      logger.error(`Uncaught Exception: ${error.message}`, error.stack);
      process.exit(1);
    });
  } catch (error) {
    console.error('Failed to start application:', error);
    process.exit(1);
  }
}

void main();
