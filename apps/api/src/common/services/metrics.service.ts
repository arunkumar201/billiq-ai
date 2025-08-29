import { env } from '@/config/load-env';
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as client from 'prom-client';

@Injectable()
export class MetricsService implements OnModuleInit, OnModuleDestroy {
  private readonly registry: client.Registry;
  private systemMetricsTimer?: ReturnType<typeof setInterval>;

  // HTTP Metrics
  private readonly httpRequestsTotal: client.Counter<string>;
  private readonly httpRequestDuration: client.Histogram<string>;
  private readonly httpRequestSize: client.Histogram<string>;
  private readonly httpResponseSize: client.Histogram<string>;

  // Application Metrics
  private readonly activeConnections: client.Gauge<string>;
  private readonly databaseConnections: client.Gauge<string>;
  private readonly redisConnections: client.Gauge<string>;

  // Business Metrics
  private readonly queueJobs: client.Gauge<string>;
  private readonly queueProcessingTime: client.Histogram<string>;
  private readonly cacheHitRate: client.Counter<string>;

  // Error Metrics
  private readonly errorRate: client.Counter<string>;
  private readonly databaseErrors: client.Counter<string>;

  // Custom Metrics
  private readonly customMetrics: Map<
    string,
    client.Counter<string> | client.Gauge<string> | client.Histogram<string>
  >;

  constructor() {
    this.registry = new client.Registry();
    this.customMetrics = new Map();

    // Collect default metrics (CPU, memory, etc.)
    client.collectDefaultMetrics({
      register: this.registry,
    });

    // Initialize HTTP metrics
    this.httpRequestsTotal = new client.Counter({
      name: 'billiq_http_requests_total',
      help: 'Total number of HTTP requests',
      labelNames: ['method', 'route', 'status_code'],
      registers: [this.registry],
    });

    this.httpRequestDuration = new client.Histogram({
      name: 'billiq_http_request_duration_seconds',
      help: 'Duration of HTTP requests in seconds',
      labelNames: ['method', 'route', 'status_code'],
      buckets: [0.1, 0.3, 0.5, 0.7, 1, 3, 5, 7, 10],
      registers: [this.registry],
    });

    this.httpRequestSize = new client.Histogram({
      name: 'billiq_http_request_size_bytes',
      help: 'Size of HTTP requests in bytes',
      labelNames: ['method', 'route'],
      buckets: [100, 1000, 10000, 100000, 1000000],
      registers: [this.registry],
    });

    this.httpResponseSize = new client.Histogram({
      name: 'billiq_http_response_size_bytes',
      help: 'Size of HTTP responses in bytes',
      labelNames: ['method', 'route', 'status_code'],
      buckets: [100, 1000, 10000, 100000, 1000000],
      registers: [this.registry],
    });

    // Initialize application metrics
    this.activeConnections = new client.Gauge({
      name: 'billiq_active_connections',
      help: 'Number of active connections',
      registers: [this.registry],
    });

    this.databaseConnections = new client.Gauge({
      name: 'billiq_database_connections',
      help: 'Number of database connections',
      labelNames: ['state'],
      registers: [this.registry],
    });

    this.redisConnections = new client.Gauge({
      name: 'billiq_redis_connections',
      help: 'Number of Redis connections',
      labelNames: ['state'],
      registers: [this.registry],
    });

    // Initialize business metrics
    this.queueJobs = new client.Gauge({
      name: 'billiq_queue_jobs',
      help: 'Number of jobs in queue',
      labelNames: ['queue', 'state'],
      registers: [this.registry],
    });

    this.queueProcessingTime = new client.Histogram({
      name: 'billiq_queue_processing_time_seconds',
      help: 'Time taken to process queue jobs',
      labelNames: ['queue', 'job_type'],
      buckets: [0.1, 0.5, 1, 5, 10, 30, 60, 300],
      registers: [this.registry],
    });

    this.cacheHitRate = new client.Counter({
      name: 'billiq_cache_operations_total',
      help: 'Total cache operations',
      labelNames: ['operation', 'result'],
      registers: [this.registry],
    });

    // Initialize error metrics
    this.errorRate = new client.Counter({
      name: 'billiq_errors_total',
      help: 'Total number of errors',
      labelNames: ['type', 'severity'],
      registers: [this.registry],
    });

    this.databaseErrors = new client.Counter({
      name: 'billiq_database_errors_total',
      help: 'Total number of database errors',
      labelNames: ['operation', 'error_type'],
      registers: [this.registry],
    });
  }

  onModuleInit() {
    const observabilityEnabled = env.OBSERVABILITY_ENABLED;
    if (observabilityEnabled) {
      this.systemMetricsTimer = setInterval(() => {
        this.collectSystemMetrics();
      }, 30000); // Every 30 seconds
    }
  }

  onModuleDestroy() {
    if (this.systemMetricsTimer) {
      clearInterval(this.systemMetricsTimer);
      this.systemMetricsTimer = undefined;
    }
  }

  // HTTP Metrics
  recordHttpRequest(
    method: string,
    route: string,
    statusCode: number,
    duration: number,
    requestSize?: number,
    responseSize?: number,
  ): void {
    const labels = { method, route, status_code: statusCode.toString() };

    this.httpRequestsTotal.inc(labels);
    this.httpRequestDuration.observe(labels, duration / 1000); // Convert to seconds

    if (requestSize) {
      this.httpRequestSize.observe({ method, route }, requestSize);
    }

    if (responseSize) {
      this.httpResponseSize.observe(labels, responseSize);
    }
  }

  // Connection Metrics
  setActiveConnections(count: number): void {
    this.activeConnections.set(count);
  }

  setDatabaseConnections(active: number, idle: number): void {
    this.databaseConnections.set({ state: 'active' }, active);
    this.databaseConnections.set({ state: 'idle' }, idle);
  }

  setRedisConnections(active: number, idle: number): void {
    this.redisConnections.set({ state: 'active' }, active);
    this.redisConnections.set({ state: 'idle' }, idle);
  }

  // Queue Metrics
  setQueueJobs(
    queue: string,
    waiting: number,
    active: number,
    completed: number,
    failed: number,
  ): void {
    this.queueJobs.set({ queue, state: 'waiting' }, waiting);
    this.queueJobs.set({ queue, state: 'active' }, active);
    this.queueJobs.set({ queue, state: 'completed' }, completed);
    this.queueJobs.set({ queue, state: 'failed' }, failed);
  }

  recordQueueProcessingTime(
    queue: string,
    jobType: string,
    duration: number,
  ): void {
    this.queueProcessingTime.observe(
      { queue, job_type: jobType },
      duration / 1000,
    );
  }

  // Cache Metrics
  recordCacheOperation(
    operation: 'get' | 'set' | 'del',
    result: 'hit' | 'miss' | 'success' | 'error',
  ): void {
    this.cacheHitRate.inc({ operation, result });
  }

  // Error Metrics
  recordError(
    type: string,
    severity: 'low' | 'medium' | 'high' | 'critical',
  ): void {
    this.errorRate.inc({ type, severity });
  }

  recordDatabaseError(operation: string, errorType: string): void {
    this.databaseErrors.inc({ operation, error_type: errorType });
  }

  // Custom Metrics
  createCounter(
    name: string,
    help: string,
    labelNames?: string[],
  ): client.Counter<string> {
    const counter = new client.Counter({
      name: `billiq_${name}`,
      help,
      labelNames: labelNames || [],
      registers: [this.registry],
    });
    this.customMetrics.set(name, counter);
    return counter;
  }

  createGauge(
    name: string,
    help: string,
    labelNames?: string[],
  ): client.Gauge<string> {
    const gauge = new client.Gauge({
      name: `billiq_${name}`,
      help,
      labelNames: labelNames || [],
      registers: [this.registry],
    });
    this.customMetrics.set(name, gauge);
    return gauge;
  }

  createHistogram(
    name: string,
    help: string,
    labelNames?: string[],
    buckets?: number[],
  ): client.Histogram<string> {
    const histogram = new client.Histogram({
      name: `billiq_${name}`,
      help,
      labelNames: labelNames || [],
      buckets,
      registers: [this.registry],
    });
    this.customMetrics.set(name, histogram);
    return histogram;
  }

  getCustomMetric(
    name: string,
  ):
    | client.Counter<string>
    | client.Gauge<string>
    | client.Histogram<string>
    | undefined {
    return this.customMetrics.get(name);
  }

  // System Metrics Collection
  private collectSystemMetrics(): void {
    // Collect memory usage
    const memUsage = process.memoryUsage();
    const memoryGauge =
      (this.customMetrics.get('memory_usage') as client.Gauge<string>) ||
      this.createGauge('memory_usage', 'Memory usage in bytes', ['type']);

    memoryGauge.set({ type: 'rss' }, memUsage.rss);
    memoryGauge.set({ type: 'heap_used' }, memUsage.heapUsed);
    memoryGauge.set({ type: 'heap_total' }, memUsage.heapTotal);
    memoryGauge.set({ type: 'external' }, memUsage.external);

    // Collect event loop lag
    const start = process.hrtime.bigint();
    setImmediate(() => {
      const lag = Number(process.hrtime.bigint() - start) / 1e6; // Convert to milliseconds
      const eventLoopLag =
        (this.customMetrics.get('event_loop_lag') as client.Gauge<string>) ||
        this.createGauge(
          'event_loop_lag',
          'Event loop lag in milliseconds',
          [],
        );
      eventLoopLag.set(lag);
    });
  }

  // Get metrics for Prometheus scraping
  async getMetrics(): Promise<string> {
    return this.registry.metrics();
  }

  // Record custom metric (generic method)
  recordCustomMetric(
    name: string,
    value: number,
    labels?: Record<string, string>,
  ): void {
    const metric = this.customMetrics.get(name);
    if (metric) {
      if (metric instanceof client.Counter) {
        metric.inc(labels, value);
      } else if (metric instanceof client.Gauge) {
        metric.set(labels, value);
      } else if (metric instanceof client.Histogram) {
        metric.observe(labels, value);
      }
    } else {
      // Create a gauge by default for unknown metrics
      const gauge = this.createGauge(
        name,
        `Custom metric: ${name}`,
        labels ? Object.keys(labels) : [],
      );
      gauge.set(labels, value);
    }
  }

  // Get registry for middleware
  getRegistry(): client.Registry {
    return this.registry;
  }
}
