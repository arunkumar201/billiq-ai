import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { env } from './config/load-env';
import { HealthModule } from './health/health.module';
import { DatabaseModule } from './modules/prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
      load: [() => env],
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    ...(env.NODE_ENV !== 'production' ? [HealthModule] : []),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
