import { BullModule as Bullmq } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { getBullMQConnection } from 'src/config/redis';
import { BullmqController } from './bullmq.controller';
import { BullmqService } from './bullmq.service';

const bullmqConfig = getBullMQConnection();
@Module({
  imports: [
    Bullmq.forRoot({
      connection: bullmqConfig.connection,
      prefix: bullmqConfig.prefix,
      defaultJobOptions: bullmqConfig.defaultJobOptions,
    }),
  ],
  controllers: [BullmqController],
  providers: [BullmqService],
})
export class BullmqModule {}
