import { Global, Module } from '@nestjs/common';
import { MonitoringMiddleware } from '../middleware/monitoring.middleware';
import { CustomLoggerService } from '../services/logger.service';
import { MetricsService } from '../services/metrics.service';
import { QueueMetricsService } from '../services/queue-metrics.service';

@Global()
@Module({
  providers: [
    CustomLoggerService,
    MetricsService,
    QueueMetricsService,
    MonitoringMiddleware,
  ],
  exports: [
    CustomLoggerService,
    MetricsService,
    QueueMetricsService,
    MonitoringMiddleware,
  ],
})
export class ObservabilityModule {}
