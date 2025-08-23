import { BullModule as Bullmq } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { bullmqConnection } from 'src/config/redis';
import { BullmqController } from './bullmq.controller';
import { BullmqService } from './bullmq.service';

@Module({
  imports: [
    Bullmq.forRoot({
      ...bullmqConnection,
    }),
  ],
  controllers: [BullmqController],
  providers: [BullmqService],
})
export class BullmqModule {}
