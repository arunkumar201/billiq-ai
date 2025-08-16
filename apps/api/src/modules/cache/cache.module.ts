import { CacheModule } from '@nestjs/cache-manager';
import { Global, Module } from '@nestjs/common';
import { getCacheRedisConfig } from '../../config/redis';

@Global()
@Module({
  imports: [
    CacheModule.register({
      ...getCacheRedisConfig(),
      isGlobal: true,
    }),
  ],
  exports: [CacheModule],
})
export class AppCacheModule {}
