import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { BullBoardConfig } from './bull-board.config';

@Module({
  providers: [
    {
      provide: BullBoardConfig,
      useValue: BullBoardConfig.getInstance(),
    },
  ],
  exports: [BullBoardConfig],
})
export class BullBoardModule implements NestModule {
  constructor(private readonly bullBoardConfig: BullBoardConfig) {}

  configure(consumer: MiddlewareConsumer) {
    const router = this.bullBoardConfig.getExpressRouter();
    consumer.apply(router).forRoutes('/admin/queues');
  }
}
