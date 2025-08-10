import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    snapshot: true,
  });

  // Enable CORS
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://127.0.0.1:3000',
      'http://127.0.0.1:3001',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  });

  // Use global exception filter (if it's lightweight)
  app.useGlobalFilters(new HttpExceptionFilter());

  // Use global interceptor (if it's lightweight)
  app.useGlobalInterceptors(new TransformInterceptor());

  // Use global validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  app.enableShutdownHooks();

  // Set global prefix
  app.setGlobalPrefix('api/v1');

  if (process.env.NODE_ENV !== 'production') {
    const { DocumentBuilder, SwaggerModule } = await import('@nestjs/swagger');

    const config = new DocumentBuilder()
      .setTitle('Billiq AI API')
      .setDescription('The Billiq AI API documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('Users', 'User management endpoints')
      .addServer('http://localhost:3001', 'Development server')
      .addServer('https://api.billiq.ai', 'Production server')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document, {
      swaggerOptions: {
        persistAuthorization: true,
      },
      customSiteTitle: 'Billiq AI API Documentation',
    });
  }

  const port = process.env.PORT || 3001;
  app.use(
    helmet.hidePoweredBy(),
    helmet.frameguard({ action: 'sameorigin' }),
    helmet.noSniff(), // Prevents browsers from following the declared MIME types
  );
  await app.listen(port);

  // Optional logging only in dev/local
  if (process.env.NODE_ENV !== 'production') {
    console.log(`🚀 App running at: http://localhost:${port}`);
    console.log(`📚 Docs at:       http://localhost:${port}/docs`);
    console.log(
      `📚 Auth Docs at:       http://localhost:${port}/api/v1/auth/docs`,
    );
  }
}

bootstrap();
