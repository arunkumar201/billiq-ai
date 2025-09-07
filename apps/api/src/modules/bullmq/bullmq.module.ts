import { BullModule, BullModule as Bullmq } from '@nestjs/bullmq';
import { Module, forwardRef } from '@nestjs/common';
import { bullmqConnection } from 'src/config/redis';
import { EmailModule } from '../email/email.module';
import { BullmqController } from './bullmq.controller';
import { BullmqService } from './bullmq.service';
import { getAllQueueNames } from './constants/queue-names';
import { BullBoardModule } from './dashboard/bull-board.module';
import { EmailProcessor } from './queues/email/email.processor';
import { EmailQueue } from './queues/email/email.queue';

const allQueues = getAllQueueNames();

const envFilter = process.env.WORKER_QUEUES?.split(',')
  .map((s) => s.trim())
  .filter(Boolean);

const enabledQueues =
  envFilter?.length > 0 ? allQueues.filter((q) => envFilter.includes(q)) : allQueues;

@Module({
  imports: [
    forwardRef(() => EmailModule),
    Bullmq.forRoot({
      ...bullmqConnection,
    }),
    BullBoardModule,
    ...enabledQueues.map((name) => BullModule.registerQueue({ name })),
  ],
  controllers: [BullmqController],
  providers: [BullmqService, EmailQueue, EmailProcessor],
  exports: [EmailQueue],
})
export class BullmqModule {}
