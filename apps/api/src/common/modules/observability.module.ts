import { Global, Module } from '@nestjs/common';
import { MonitoringMiddleware } from '../middleware/monitoring.middleware';
import { MetricsService } from '../services/metrics.service';
import { QueueMetricsService } from '../services/queue-metrics.service';

/**
 * ObservabilityModule - Global module for metrics and monitoring
 *
 * Note: Logging is now provided by nestjs-pino's LoggerModule in AppModule.
 * CustomLoggerService has been replaced with PinoLoggerService wrapper.
 */
@Global()
@Module({
  providers: [MetricsService, QueueMetricsService, MonitoringMiddleware],
  exports: [MetricsService, QueueMetricsService, MonitoringMiddleware],
})
export class ObservabilityModule {}
